import { GAME_MODE } from '../core/GameMode.js';
import { InteractionSystem } from '../systems/InteractionSystem.js?v=neighborhoodboards1';
import { RoamingEnemyManager } from './RoamingEnemyManager.js?v=roamingchase1';
import { RoamingNpcManager } from './RoamingNpcManager.js?v=ch2npcdebug1';
import { PartyFollowerManager } from './PartyFollowerManager.js?v=partyfollower1';
import { MapAssetCache } from '../core/MapAssetCache.js?v=mapperf1';

export class MapManager {
  constructor({ scenes, gameState, view, saveManager, onEncounter, onPuzzle, onInteract, onExit, onEnter, onMove, onNpcApproach, assetCache = new MapAssetCache() }) {
    this.scenes = scenes; this.gameState = gameState; this.view = view; this.saveManager = saveManager; this.onEncounter=onEncounter; this.onPuzzle=onPuzzle;
    this.onInteract=onInteract;this.onExit=onExit;this.onEnter=onEnter;this.onMove=onMove;this.assetCache=assetCache;this.scene = null; this.position = { x: 0, y: 0 };
    this.roamingEnemies=new RoamingEnemyManager({gameState,view,saveManager,isCollision:(position)=>this.isCollision(position),onEncounter:(enemy)=>this.handleRoamingEncounter(enemy)});
    this.roamingNpcs=new RoamingNpcManager({gameState,view,saveManager,isCollision:(position,ignoreId)=>this.isCollision(position,ignoreId),onPositionChange:()=>this.refreshInteraction(),onApproach:onNpcApproach});
    this.partyFollowers=new PartyFollowerManager({gameState,view,saveManager,isCollision:(position,ignoreId)=>this.isCollision(position,ignoreId),onPositionChange:()=>this.refreshInteraction()});
  }
  enter(sceneId, { resetToSpawn = false, position = null, direction = null } = {}) {
    const measureStart=globalThis.performance?.now?.()??0;
    const scene = this.scenes.find((item) => item.id === sceneId && item.type === 'map');
    if (!scene) throw new Error(`找不到探索場景：${sceneId}`);
    if(scene.id==='home_map'&&!this.gameState.get('flags.albumParentPostBattleComplete')){
      const albumQuest=this.gameState.get('quests.ch1_album_path')??{};
      const phase3Recorded=(albumQuest.completedStages??[]).includes('complete_album_profile_phase')||albumQuest.stageId==='complete_album_profile_phase';
      const parentConversationPending=Boolean(this.gameState.get('flags.albumAwaitingParent')||this.gameState.get('flags.albumPhase3Complete')||this.gameState.get('flags.albumBattleComplete')||(this.gameState.get('defeatedBosses')??[]).includes('album')||phase3Recorded);
      if(parentConversationPending)this.gameState.set('flags.albumAwaitingParent',true);
    }
    this.scene = scene;
    const savedPosition = this.gameState.get(`exploration.mapPositions.${scene.id}`);
    const useTransitionPosition=this.isValidPosition(position)&&!this.isCollision(position);
    const useSavedPosition=!useTransitionPosition&&!resetToSpawn&&this.isValidPosition(savedPosition)&&!this.isCollision(savedPosition);
    this.position = useTransitionPosition ? {...position} : useSavedPosition ? savedPosition : { ...scene.spawn };
    if(useTransitionPosition&&direction)this.gameState.set('exploration.facing',direction);
    else if(!useSavedPosition&&scene.spawnFacing)this.gameState.set('exploration.facing',scene.spawnFacing);
    this.gameState.set('sceneId', scene.id);
    this.gameState.set('mode', GAME_MODE.EXPLORATION);
    this.gameState.set('playerMovementLocked', false);
    this.persistExploration();
    this.view.open(); this.view.render(scene, this.position, (to) => this.enter(to), (enemyId)=>this.onEncounter?.(enemyId), (puzzleId)=>this.onPuzzle?.(puzzleId));this.roamingEnemies.enter(scene);this.roamingNpcs.enter(scene);this.partyFollowers.enter(scene,this.position); this.view.move(this.position, this.gameState.get('exploration.facing') ?? scene.spawnFacing ?? 'down');this.refreshInteraction();this.onEnter?.(scene);
    this.assetCache.preloadNeighbors(scene,this.scenes);
    const measureEnd=globalThis.performance?.now?.()??measureStart;
    this.lastEnterMetric={sceneId:scene.id,durationMs:Number((measureEnd-measureStart).toFixed(2))};
    globalThis.performance?.measure?.(`map-enter:${scene.id}`,{start:measureStart,end:measureEnd});
  }
  move(dx, dy) {
    if (!this.scene || this.gameState.get('playerMovementLocked')) return false;
    const facing = Math.abs(dx) >= Math.abs(dy) ? (dx < 0 ? 'left' : 'right') : (dy < 0 ? 'up' : 'down');
    const grid = this.grid;
    const next = {
      x: Math.max(0, Math.min(grid.width - 1, this.position.x + dx)),
      y: Math.max(0, Math.min(grid.height - 1, this.position.y + dy))
    };
    this.gameState.set('exploration.facing', facing);
    const moved=!this.isCollision(next);
    if (moved) {this.position = next;this.partyFollowers.recordPlayerPosition(this.position);}
    this.persistExploration();
    this.view.move(this.position, facing, { blocked: this.isCollision(next) });
    if(moved&&this.roamingEnemies.checkPlayer(this.position))return true;
    if(moved&&this.activateEnterTrigger())return true;
    this.refreshInteraction();
    if(moved)this.onMove?.(this.position,this.scene);
    return moved;
  }

  activateEnterTrigger(){
    const trigger=(this.scene?.triggers??[]).find((item)=>item.activation==='enter'&&item.position.x===this.position.x&&item.position.y===this.position.y&&this.meetsCondition(item)&&!(item.once&&this.gameState.get(`flags.triggers.${item.id}`)));
    if(!trigger)return false;
    if(trigger.once)this.gameState.set(`flags.triggers.${trigger.id}`,true);
    if(trigger.type==='battle'){
      const countPath=`flags.encounterCounts.${this.scene.id}`;
      const count=this.gameState.get(countPath)??0;
      const limit=this.scene.maxRandomEncounters??2;
      if(count>=limit){this.view.showMessage?.('這個區域已經恢復平靜，暫時不會再遇到小怪。');this.saveManager.save();return true;}
      this.gameState.set(countPath,count+1);this.saveManager.save();this.onEncounter?.(trigger.enemyId);return true;
    }
    if(trigger.type==='quest'){
      const message=this.onInteract?.({...trigger,source:'trigger',interaction:{kind:'quest',message:trigger.message}});
      if(message)this.view.showMessage?.(message);
      this.saveManager.save();return true;
    }
    if(trigger.type==='event'){
      const message=this.onInteract?.({...trigger,source:'trigger',interaction:{kind:'act_event',eventId:trigger.eventId}});
      if(message)this.view.showMessage?.(message);
      this.saveManager.save();return true;
    }
    return false;
  }
  handleRoamingEncounter(enemy){
    const countPath=`flags.encounterCounts.${this.scene.id}`;
    const count=this.gameState.get(countPath)??0;
    const limit=this.scene.maxRandomEncounters??2;
    if(count>=limit){
      this.roamingEnemies.markDefeated(enemy.id);
      this.gameState.set('playerMovementLocked',false);
      this.view.showMessage?.('這個區域已經恢復平靜，暫時不會再遇到小怪。');
      return;
    }
    this.gameState.set(countPath,count+1);this.saveManager.save();
    const launch=()=>this.onEncounter?.(enemy.encounterId,{roamingEnemyId:enemy.id,enemyType:enemy.enemyType});
    if(this.view.transition)this.view.transition(launch);else launch();
  }

  northFirst(target){
    return target?.id==='neighborhood_to_ch2_community_event'&&!this.gameState.get('flags.ch2Started')&&!this.gameState.get('flags.ch2OpeningSceneActive')&&!this.gameState.get('flags.ch2TravelToEventAvailable')?'↑ 目前先往北側照片街道，再到學校。':null;
  }
  interact() {
    if (!this.scene || this.gameState.get('playerMovementLocked') || this.gameState.get('mode') !== GAME_MODE.EXPLORATION) return false;
    const target = this.refreshInteraction();
    if (!target) return false;
    if (target.source === 'entity') {
      this.roamingNpcs.pause(target.id,this.position);
      const message = this.onInteract?.(target, this.scene);
      if (message) this.view.showMessage?.(message);
    } else if (target.type === 'exit') {
      if(this.northFirst(target)){this.view.showMessage?.(this.northFirst(target));return true}
      if(this.onExit?.(target,this.scene))return true;
      const conditionMet=this.meetsCondition(target);
      if(conditionMet){const destination=this.resolveDestination(target);const options={position:destination.targetPosition??null,direction:destination.targetDirection??null};this.gameState.set('playerMovementLocked',true);if(this.view.transition)this.view.transition(()=>this.enter(destination.to,options));else this.enter(destination.to,options);}else this.view.showMessage?.(target.lockedMessage??'目前無法進入。');
    }
    else if (target.type === 'puzzle') this.onPuzzle?.(target.puzzleId);
    else if (target.type === 'boss') {
      const conditionMet = this.meetsCondition(target);
      if (conditionMet) this.onEncounter?.(target.bossId);
      else this.view.showMessage?.(target.lockedMessage ?? '無法進入。');
    }
    return true;
  }

  refreshInteraction() {
    const facing = this.gameState.get('exploration.facing') ?? 'down';
    this.view.refreshEntityVisibility?.(this.scene);
    const entities=(this.scene?.entities??[]).filter((entity)=>this.isEntityVisible(entity)&&!(entity.interaction?.kind!=='talk'&&entity.interaction?.requiredFlag&&!this.gameState.get(`flags.${entity.interaction.requiredFlag}`)));
    this.currentInteraction = this.scene ? InteractionSystem.findTarget({...this.scene,entities}, this.position, facing) : null;
    if(this.currentInteraction?.interaction?.hiddenUntilFlag&&!this.gameState.get(`flags.${this.currentInteraction.interaction.hiddenUntilFlag}`))this.currentInteraction=null;
    if(this.currentInteraction?.interaction?.hiddenWhenFlag&&this.gameState.get(`flags.${this.currentInteraction.interaction.hiddenWhenFlag}`))this.currentInteraction=null;
    if(this.currentInteraction?.interaction?.kind!=='talk'&&this.currentInteraction?.interaction?.requiredFlag&&!this.gameState.get(`flags.${this.currentInteraction.interaction.requiredFlag}`))this.currentInteraction=null;
    this.gameState.set('exploration.interactionTargetId', this.currentInteraction?.id ?? null);
    const destination=this.currentInteraction?.type==='exit'?this.resolveDestination(this.currentInteraction):null;
    const prompt = this.northFirst(this.currentInteraction) ?? this.currentInteraction?.interaction?.prompt ?? destination?.prompt ?? this.currentInteraction?.prompt ?? '';
    this.view.setInteraction?.(prompt, this.currentInteraction?.id ?? null);
    return this.currentInteraction;
  }

  get grid() { return this.scene?.grid ?? { width: 6, height: 4 }; }
  setFollower(characterId,options){this.partyFollowers.setFollower(characterId,options);}
  clearFollower(characterId){this.partyFollowers.clearFollower(characterId);}
  meetsCondition(target){const single=!target.condition||this.gameState.get(`flags.${target.condition.flag}`)===target.condition.equals;const anyFlags=target.requiredAnyFlags??[];return single&&(!anyFlags.length||anyFlags.some((flag)=>this.gameState.get(`flags.${flag}`)));}
  resolveDestination(target){
    const alternate=target.destinationWhen;
    if(target.id==='album_room_to_gallery'&&alternate&&!this.gameState.get('flags.albumParentPostBattleComplete')&&(this.gameState.get('flags.albumPhase3Complete')||this.gameState.get('flags.albumBattleComplete')||this.gameState.get('defeatedBosses')?.includes('album')))return {...target,...alternate};
    if(alternate&&this.gameState.get(`flags.${alternate.flag}`)===alternate.equals)return {...target,...alternate};
    return target;
  }
  isValidPosition(position) {
    return position && Number.isInteger(position.x) && Number.isInteger(position.y)
      && position.x >= 0 && position.y >= 0 && position.x < this.grid.width && position.y < this.grid.height;
  }
  isEntityVisible(entity){const interaction=entity.interaction??{};const all=(interaction.visibleWhenAllFlags??[]).every((flag)=>this.gameState.get(`flags.${flag}`));return all&&(!interaction.hiddenUntilFlag||this.gameState.get(`flags.${interaction.hiddenUntilFlag}`))&&(!interaction.hiddenWhenFlag||!this.gameState.get(`flags.${interaction.hiddenWhenFlag}`));}
  isCollision(position,ignoreEntityId=null) { const interactionFront=!ignoreEntityId&&(this.scene?.entities??[]).filter((entity)=>this.isEntityVisible(entity)).some((entity)=>{const fronts=entity.interaction?.frontPositions??(entity.interaction?.frontPosition?[entity.interaction.frontPosition]:[]);return fronts.some((front)=>front.x===position.x&&front.y===position.y);});if(interactionFront)return false;return (this.scene?.collisions ?? []).some((point) => point.x === position.x && point.y === position.y) || (this.scene?.collisionRects ?? []).some((rect)=>position.x>=rect.x&&position.x<rect.x+rect.width&&position.y>=rect.y&&position.y<rect.y+rect.height) || (this.scene?.entities ?? []).filter((entity)=>!entity.nonBlocking&&entity.id!==ignoreEntityId&&this.isEntityVisible(entity)).some((entity) => ['npc','object'].includes(entity.type) && entity.position.x === position.x && entity.position.y === position.y); }
  persistExploration() {
    this.gameState.set(`exploration.mapPositions.${this.scene.id}`, this.position);
    this.saveManager.save();
  }
}
