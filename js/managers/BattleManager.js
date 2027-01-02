import { BattleFormula } from '../systems/BattleFormula.js';
import { EmotionSystem } from '../systems/EmotionSystem.js';
import { STATUS_DEFINITIONS, StatusSystem } from '../systems/StatusSystem.js';

export const BATTLE_PHASE = Object.freeze({ START:'BATTLE_START', PLAYER:'PLAYER_TURN', PLAYER_RESOLVE:'PLAYER_ACTION_RESOLVE', ENEMY:'ENEMY_TURN', ENEMY_RESOLVE:'ENEMY_ACTION_RESOLVE', STATUS:'STATUS_RESOLVE', CHECK:'CHECK_END', VICTORY:'VICTORY', DEFEAT:'DEFEAT' });
const LABELS={BATTLE_START:'戰鬥開始',PLAYER_TURN:'玩家回合',PLAYER_ACTION_RESOLVE:'結算玩家行動',ENEMY_TURN:'敵方回合',ENEMY_ACTION_RESOLVE:'結算敵方行動',STATUS_RESOLVE:'狀態結算',CHECK_END:'確認勝敗',VICTORY:'勝利',DEFEAT:'敗北',SPECIAL_VICTORY:'特殊勝利',PHASE_COMPLETE:'第一階段完成'};

export class BattleManager {
  constructor({ gameState, enemies, bosses=[], view, saveManager, onStart, onExit }) { this.gameState=gameState; this.enemies=enemies; this.bosses=bosses; this.view=view; this.saveManager=saveManager; this.onStart=onStart; this.onExit=onExit;this.context={}; }
  start(enemyId,context={}) {
    const source=this.enemies.find((enemy)=>enemy.id===enemyId); if(!source) throw new Error(`找不到敵人：${enemyId}`);
    this.context=context;this.onStart?.(this.context,source);
    const player=this.gameState.get('player');
    this.battle={ phase:BATTLE_PHASE.START, round:1, player:{...player,emotion:this.gameState.get('emotion'),statuses:[]}, enemy:{...source,emotion:source.emotion??'AWARENESS',hp:source.maxHp,statuses:[]}, clue:'', ended:false };
    this.view.resetResult(); this.view.open(); this.view.addLog(`${source.displayName} 出現了。`); this.transition(BATTLE_PHASE.PLAYER);this.persistBattle();
  }
  startBoss(bossId,context={}){const source=this.bosses.find((boss)=>boss.id===bossId);if(!source)throw new Error(`找不到 Boss：${bossId}`);this.context=context;this.onStart?.(this.context,source);const player=this.gameState.get('player');const phaseLimit=context.phaseLimit??null;const phaseIndex=source.phases.findIndex((phase)=>phase.id===phaseLimit);const startResistance=phaseIndex>0?source.phases[phaseIndex-1].minResistance-1:source.maxResistance;this.battle={phase:BATTLE_PHASE.START,round:1,player:{...player,emotion:this.gameState.get('emotion'),statuses:[]},enemy:{...source,maxHp:source.maxResistance,hp:startResistance,statuses:[]},isBoss:true,phaseLimit,bossPhase:null,observeCount:0,communicateCount:0,askFirstUnlocked:false,clue:'',ended:false};this.updateBossPhase(true);this.view.resetResult();this.view.open();this.view.addLog(phaseLimit?`ALBUM 展開「${this.battle.bossPhase.displayName}」屏障。`:'ALBUM 守著所有被分享的照片。');this.transition(BATTLE_PHASE.PLAYER);this.persistBattle();}
  restore(snapshot){const source=snapshot.isBoss?this.bosses.find((item)=>item.id===snapshot.enemyId):this.enemies.find((item)=>item.id===snapshot.enemyId);if(!source)throw new Error(`無法還原戰鬥：${snapshot.enemyId}`);this.context=snapshot.context??{};this.onStart?.(this.context,source);this.battle={phase:BATTLE_PHASE.PLAYER,round:snapshot.round,player:{...this.gameState.get('player'),...snapshot.player,statuses:snapshot.player.statuses??[]},enemy:{...source,maxHp:snapshot.isBoss?source.maxResistance:source.maxHp,hp:snapshot.enemyHp,statuses:[]},isBoss:snapshot.isBoss,phaseLimit:snapshot.phaseLimit??snapshot.context?.phaseLimit??null,observeCount:snapshot.observeCount??0,communicateCount:snapshot.communicateCount??0,askFirstUnlocked:snapshot.askFirstUnlocked??false,tactics:snapshot.tactics??{},clue:snapshot.clue??'',ended:false,bossPhase:null};if(snapshot.isBoss)this.updateBossPhase(true);this.view.resetResult();this.view.open();this.view.addLog(`已還原第 ${snapshot.round} 回合的戰鬥。`);this.transition(BATTLE_PHASE.PLAYER);}
  persistBattle(){if(!this.battle||this.battle.ended)return;this.gameState.set('flags.activeBattle',{enemyId:this.battle.enemy.id,isBoss:Boolean(this.battle.isBoss),phaseLimit:this.battle.phaseLimit??null,round:this.battle.round,enemyHp:this.battle.enemy.hp,player:{hp:this.battle.player.hp,sp:this.battle.player.sp,emotion:this.battle.player.emotion,statuses:this.battle.player.statuses},observeCount:this.battle.observeCount??0,communicateCount:this.battle.communicateCount??0,askFirstUnlocked:this.battle.askFirstUnlocked??false,tactics:this.battle.tactics??{},clue:this.battle.clue,context:this.context});this.saveManager.save();}
  clearBattleCheckpoint(){this.gameState.set('flags.activeBattle',null);}
  updateBossPhase(initial=false){if(!this.battle.isBoss)return;const next=this.battle.enemy.phases.find((phase)=>this.battle.enemy.hp>=phase.minResistance)??this.battle.enemy.phases.at(-1);if(this.battle.bossPhase?.id!==next.id){this.battle.bossPhase=next;Object.assign(this.battle.enemy,{intent:next.intent,actionName:next.actionName,attack:next.attack,inflictedStatus:next.inflictedStatus});if(!initial)this.view.addLog(`ALBUM 進入「${next.displayName}」階段，戰鬥狀態保持不變。`);}}
  transition(phase) { this.battle.phase=phase; this.render(); }
  strategy(){
    const b=this.battle,t=b.tactics??{},id=b.phaseLimit||b.enemy.id;
    const photos=this.gameState.get('puzzleProgress.rin_photo_inspection.evidence')??[];
    const allies=this.gameState.get('partners.knownIds')??[];
    const surge=id==='sharer'&&!t.stopped&&(t.copies||0)>0;
    const trail=['好友','班群','公開'].map((v,i)=>i<(t.copies||0)?'◌'+v:v).join(' → ');
    const slot=id==='sharer'?(t.stopped?1:0):id.startsWith('phase_')?Number(id[6]):t.tracking??0;
    const decoy={sharer:t.stopped?'再縮小一次':'只關通知',phase_1_memory:'替大家同意',phase_2_exposure:'刪掉自己的相簿',phase_3_profile:'用背景猜姓名'}[id];
    const info={
      sharer:[t.stopped?'新轉傳已停，舊副本仍在':trail+(surge?' · 下一回合連續轉傳兩次':' · 即將複製'),t.stopped?'聯絡收件人刪副本':'縮小範圍',t.stopped?'處理已傳出的副本':'阻止下一次複製'],
      tracker:[['校徽 → 學校','定位 → 地點','時鐘 → 作息'][slot],['遮蔽校徽','模糊位置','遮蔽時間'][slot],'解除追蹤'],
      phase_1_memory:['同意盾 · 誰也在照片裡？','私人珍藏','保留回憶，先不公開'],
      phase_2_exposure:[t.stopped?'已停止新轉傳':trail,'縮小範圍','停止新增觀眾'],
      phase_3_profile:['正把背景拼成身分',photos.length?'RIN 相片 '+photos.map(n=>n+1).join('、'):'用回憶比對','線索不等於證明']
    }[id];
    if(!info)return {};
    const helper=id==='sharer'||id==='phase_2_exposure'?allies.includes('kai')?'KAI 暫停轉傳':'':photos.length?'RIN 辨識照片':allies.includes('mio')?'MIO 協商界線':'';
    return {counterId:'MASK_'+id+'_'+slot,alternative:t.ready&&decoy?decoy:id==='tracker'&&t.ready?['模糊位置','遮蔽時間','遮蔽校徽'][slot]:'',slot,intent:info[0],counter:t.ready?info[1]:'',reason:info[2],helper:!t.assisted&&helper?helper:'',photos};
  }
  render() { const phaseNumber=this.battle.isBoss?this.battle.enemy.phases.findIndex((phase)=>phase.id===this.battle.bossPhase?.id)+1:0;const ordinal={1:'一',2:'二',3:'三'}[phaseNumber]??phaseNumber;const phaseLabel=this.battle.phase==='PHASE_COMPLETE'?`第${ordinal}階段完成`:LABELS[this.battle.phase];this.view.render({...this.battle,strategy:this.strategy(),hasEvidence:this.battle.isBoss&&this.hasConsentEvidence(),phaseLabel,canAct:this.battle.phase===BATTLE_PHASE.PLAYER&&!this.battle.ended}); }
  act(action) {
    if(this.battle.phase!==BATTLE_PHASE.PLAYER||this.battle.ended)return;
    const b=this.battle,t=b.tactics??={},plan=this.strategy();
    if(action.startsWith('MASK_')){
      if(!plan.counter)return;
      if(action!==plan.counterId && action!=='MASK_'+plan.slot){
        if(b.enemy.id==='sharer'){
          t.copies=Math.min(3,(t.copies||0)+1);
          b.clue=t.stopped?'縮小範圍無法移除舊副本。請聯絡收到的人。':'通知靜音了，但照片還在轉傳。先控制能看的人。';
          this.view.addLog(b.clue);this.persistBattle();this.render();return;
        }
        if(b.isBoss){
          b.clue='相簿反擊！'+plan.reason+'。請重新觀察或請夥伴協助。';
          t.ready=false;this.view.addLog(b.clue);this.persistBattle();this.render();return;
        }
        b.clue='先看敵方預告。這次要阻止的是「'+plan.intent+'」。';
        this.view.addLog(b.clue);this.render();return;
      }
      action='COUNTER';
    }
    if(!['ATTACK','OBSERVE','ALLY','COUNTER','EMOTION','COMMUNICATE','ASK_FIRST','SET_IMPULSE','SET_RESTRAINT','SET_AWARENESS'].includes(action)||action==='COMMUNICATE'&&!b.isBoss)return;
    if(action==='COUNTER'&&!plan.counter||action==='ALLY'&&(!plan.helper||b.player.sp<8)||action==='ASK_FIRST'&&!b.askFirstUnlocked)return;
    const stance=action.startsWith('SET_')?action.slice(4):'';
    if(stance&&(!['IMPULSE','RESTRAINT','AWARENESS'].includes(stance)||b.player.sp<5||t.cooldown))return;
    t.cooldown=false;
    this.transition(BATTLE_PHASE.PLAYER_RESOLVE);
    if(action==='OBSERVE'&&plan.intent){
      t.block=!t.ready;t.ready=true;
      if(!b.isBoss)b.observeCount++;
    }
    if(action==='COUNTER'||action==='ALLY'||stance){
      if(stance){
        b.player.sp-=5;b.player.emotion=stance;t.cooldown=true;
        if(stance==='IMPULSE')b.enemy.hp=Math.max(0,b.enemy.hp-23);
        else if(stance==='AWARENESS'){t.ready=true;t.block=true}
        else {t.block=true;StatusSystem.add(b.player.statuses,'PROTECTED');if(b.enemy.id==='sharer'){t.copies=0;this.view.addLog('克制阻止擴散，轉傳鏈已重置。')}if(b.enemy.id==='tracker'){t.tracking=((t.tracking??0)+2)%3;t.ready=true;this.view.addLog('反向追查，已看穿下一條線索。')}}
        this.view.addLog(stance==='IMPULSE'?'衝動：快速打散干擾，這回合沒有防護。':stance==='AWARENESS'?'覺察：找出對策並打斷敵方。':'克制：阻止這次行動並獲得防護。');
      }else{
        const ally=action==='ALLY';
        if(ally){b.player.sp-=8;t.assisted=true;t.ready=true}
        t.block=true;
        b.player.statuses=b.player.statuses.filter(s=>!['TRACKED','EXPOSED'].includes(s.id));
        if(!ally&&(b.enemy.id==='sharer'||b.phaseLimit==='phase_2_exposure'))t.stopped=true;
        const amount=ally?10:b.isBoss?14:b.enemy.id==='sharer'?31:34;
        if(!ally&&b.enemy.id==='tracker'&&b.enemy.hp>amount&&(this.gameState.get('defeatedEnemies')??[]).includes('tracker')&&!t.assisted){
          t.ready=false;
          this.view.addLog('TRACKER 切換到新的線索，舊遮罩失效。觀察、覺察或請夥伴協助。');
        }
        b.enemy.hp=Math.max(b.isBoss?1:0,b.enemy.hp-amount);
        if(!ally&&b.phaseLimit==='phase_3_profile'&&this.hasConsentEvidence())t.proved=true;
        if(!ally&&b.enemy.id==='tracker')t.tracking=(plan.slot+1)%3;
        if(!ally&&b.isBoss)t.ready=false;
        b.clue=(ally?plan.helper:plan.counter)+' · '+(b.phaseLimit==='phase_3_profile'&&!ally?'比對成功！背景只能提供線索，不能證明姓名。':plan.reason);
        if(b.phaseLimit==='phase_1_memory'&&!ally)b.clue='已改為私人珍藏，記得詢問其他入鏡的人。';
        if(!ally&&b.phaseLimit==='phase_2_exposure')b.clue='已阻止新轉傳。先前的副本仍可能存在。';
        this.view.addLog(b.clue+'，打斷成功。');
        this.view.feedback?.('communicate',{enemyId:b.enemy.id});
      }
    }
    else
    if(action==='ATTACK'){ const emotionMultiplier=EmotionSystem.multiplier(this.battle.player.emotion,this.battle.enemy.emotion); const statusMultiplier=StatusSystem.multiplier(this.battle.player.statuses,'outgoingMultiplier'); const modifiers=this.gameState.get('puzzleProgress.photo_check.battleModifiers')??[];const defModifier=modifiers.some((item)=>item.targetId===this.battle.enemy.id&&item.type==='DEF_PERCENT')?1.15:1; const baseDamage=this.battle.isBoss?12:20;const damage=BattleFormula.damage({baseDamage,emotionMultiplier,defenseMultiplier:defModifier,statusMultiplier}); this.battle.enemy.hp=Math.max(0,this.battle.enemy.hp-damage); this.view.addLog(`PLAYER 以「${EmotionSystem.label(this.battle.player.emotion)}」策略行動，情緒倍率 ${emotionMultiplier}、解謎倍率 ${defModifier}，降低 ${damage} 點${this.battle.isBoss?'抗拒度':'生命值'}。`);this.view.feedback?.('player-attack',{enemyId:this.battle.enemy.id,phaseId:this.battle.bossPhase?.id}); }
    else if(action==='OBSERVE'){if(this.battle.isBoss){const clue=this.battle.enemy.clues[Math.min(this.battle.observeCount,this.battle.enemy.clues.length-1)];this.battle.observeCount+=1;this.battle.clue=clue;this.battle.enemy.hp=Math.max(1,this.battle.enemy.hp-8);this.view.addLog(`觀察成功：${clue}。ALBUM 抗拒度降低 8 點。`);}else{this.battle.clue=this.battle.enemy.weakness;this.view.addLog(`觀察成功：發現「${this.battle.clue}」。`);}this.view.feedback?.('observe',{enemyId:this.battle.enemy.id,phaseId:this.battle.bossPhase?.id});}
    else if(action==='EMOTION'){ this.battle.player.sp=Math.max(0,this.battle.player.sp-5); this.battle.player.emotion=EmotionSystem.next(this.battle.player.emotion); StatusSystem.add(this.battle.player.statuses,'PROTECTED'); this.view.addLog(`PLAYER 切換為「${EmotionSystem.label(this.battle.player.emotion)}」，並進入「受保護」狀態。`);this.view.feedback?.('emotion',{enemyId:this.battle.enemy.id}); }
    else if(action==='COMMUNICATE'&&this.battle.isBoss){this.battle.communicateCount+=1;const puzzleDone=this.hasConsentEvidence();const reduction=t.stopped?23:puzzleDone?14:8;this.battle.enemy.hp=Math.max(1,this.battle.enemy.hp-reduction);this.view.addLog(puzzleDone?`你說明照片中的人也有決定權，ALBUM 抗拒度降低 ${reduction} 點。`:'缺少照片線索，ALBUM 只稍微動搖。');this.view.feedback?.('communicate',{enemyId:this.battle.enemy.id,phaseId:this.battle.bossPhase?.id});}
    else if(action==='ASK_FIRST'&&this.battle.isBoss&&this.battle.askFirstUnlocked){this.specialVictory();return;}
    if(this.battle.isBoss&&this.checkLimitedPhaseEnd())return;
    if(this.battle.isBoss){this.updateBossPhase();const puzzleDone=this.hasConsentEvidence();this.battle.askFirstUnlocked=this.battle.bossPhase?.id==='phase_3_profile'&&puzzleDone&&(t.proved||this.battle.observeCount>=2&&this.battle.communicateCount>=1);}
    this.transition(BATTLE_PHASE.CHECK); if(this.checkEnd())return;
    this.transition(BATTLE_PHASE.ENEMY); this.enemyTurn();
  }
  enemyTurn() {
    const b=this.battle,t=b.tactics??{};
    if(t.block){
      t.block=false;b.round++;
      this.view.addLog('已阻止這回合的行動，沒有受到傷害。');
      this.transition(BATTLE_PHASE.PLAYER);this.persistBattle();return;
    }
    if(!t.stopped&&(b.enemy.id==='sharer'||b.phaseLimit==='phase_2_exposure'))t.copies=Math.min(3,(t.copies||0)+(b.enemy.id==='sharer'&&t.copies?2:1));
    if(b.enemy.id==='sharer'&&t.copies===3&&!t.stopped){
      const heal=Math.min(3,b.enemy.maxHp-b.enemy.hp);b.enemy.hp+=heal;
      this.view.addLog('公開副本重新擴散。SHARER 回復 '+heal+' 點，縮小範圍可打斷。');
    }
    const emotionMultiplier=EmotionSystem.multiplier(this.battle.enemy.emotion,this.battle.player.emotion); const statusMultiplier=StatusSystem.multiplier(this.battle.player.statuses,'incomingMultiplier'); const damage=BattleFormula.damage({baseDamage:this.battle.enemy.attack,emotionMultiplier,statusMultiplier});
    const statusId=this.battle.enemy.inflictedStatus??'CONFUSED';const statusName=STATUS_DEFINITIONS[statusId]?.displayName??'混亂';
    this.transition(BATTLE_PHASE.ENEMY_RESOLVE); this.battle.player.hp=Math.max(0,this.battle.player.hp-damage); StatusSystem.add(this.battle.player.statuses,statusId); this.view.addLog(`${this.battle.enemy.displayName} 使用「${this.battle.enemy.actionName??'資料干擾'}」，PLAYER 受到 ${damage} 點傷害並陷入「${statusName}」。`);
    const enemyFeedback=this.battle.enemy.id==='sharer'?'enemy-sharer':this.battle.enemy.id==='tracker'?'enemy-tracker':this.battle.isBoss?'enemy-album':'player-hit';this.view.feedback?.(enemyFeedback,{enemyId:this.battle.enemy.id,phaseId:this.battle.bossPhase?.id});
    this.transition(BATTLE_PHASE.STATUS); this.battle.player.statuses=StatusSystem.tick(this.battle.player.statuses); this.battle.enemy.statuses=StatusSystem.tick(this.battle.enemy.statuses); this.view.addLog('狀態持續時間已結算。');
    this.transition(BATTLE_PHASE.CHECK); if(this.checkEnd())return;
    if(b.enemy.id==='tracker')t.tracking=((t.tracking??0)+1)%3;
    this.battle.round+=1; this.transition(BATTLE_PHASE.PLAYER);this.persistBattle();
  }
  checkEnd() {
    if(this.battle.enemy.hp<=0){ this.battle.ended=true; this.transition(BATTLE_PHASE.VICTORY); const path=this.battle.isBoss?'defeatedBosses':'defeatedEnemies';this.gameState.update(path,(ids)=>ids.includes(this.battle.enemy.id)?ids:[...ids,this.battle.enemy.id]); this.gameState.set('player.hp',this.battle.player.hp); this.gameState.set('player.sp',this.battle.player.sp); this.gameState.set('emotion',this.battle.player.emotion);this.clearBattleCheckpoint(); this.saveManager.save();this.view.feedback?.(this.battle.isBoss?'album-victory':'victory',{enemyId:this.battle.enemy.id,phaseId:this.battle.bossPhase?.id}); this.view.showResult(this.battle.isBoss?'一般勝利':'戰鬥勝利',`${this.battle.enemy.displayName} 已穩定下來。${this.battle.enemy.id==="sharer"?"已有 "+(this.battle.tactics?.copies||0)+" 組可能保留副本。":"你可以返回原探索位置。"}`); return true; }
    if(this.battle.player.hp<=0){ this.battle.ended=true; this.transition(BATTLE_PHASE.DEFEAT);this.clearBattleCheckpoint();this.gameState.set('player.hp',this.battle.player.maxHp);this.saveManager.save(); this.view.showResult('暫時撤退',this.battle.isBoss?'生命值已恢復。回到相簿房間，從這個階段再挑戰。試著觀察線索，再用溝通降低抗拒度。':'生命值已恢復。回到原來的地圖後可以再次挑戰。'); return true; }
    this.render(); return false;
  }
  checkLimitedPhaseEnd(){
    if(!this.battle.phaseLimit)return false;
    const limitedPhase=this.battle.enemy.phases.find((phase)=>phase.id===this.battle.phaseLimit);
    if(!limitedPhase)return false;
    const isFinalPhase=this.battle.enemy.phases.at(-1)?.id===limitedPhase.id;
    if(isFinalPhase?this.battle.enemy.hp>limitedPhase.minResistance:this.battle.enemy.hp>=limitedPhase.minResistance)return false;
    const completion={phase_1_memory:{flag:'albumPhase1Complete',ordinal:'第一',message:'你理解了回憶與同意可以同時被保留。'},phase_2_exposure:{flag:'albumPhase2Complete',ordinal:'第二',message:'你辨認了公開與轉傳會改變照片的控制範圍。'},phase_3_profile:{flag:'albumPhase3Complete',ordinal:'第三',message:'你拆解了多次分享共同拼出的個人資料輪廓。'}}[limitedPhase.id];
    if(!completion)return false;
    this.battle.ended=true;this.transition('PHASE_COMPLETE');
    this.gameState.set(`flags.${completion.flag}`,true);
    this.gameState.set('player.hp',this.battle.player.hp);this.gameState.set('player.sp',this.battle.player.sp);
    this.clearBattleCheckpoint();this.saveManager.save();
    this.view.showResult(`${completion.ordinal}階段完成`,`${completion.message}戰鬥停在「${limitedPhase.displayName}」，已完成本階段。`);
    return true;
  }
  hasConsentEvidence(){
    return ['sideQuests.rinPhotoInspection.completed','flags.allMemoriesComplete','puzzleProgress.photo_check.completed'].some(path=>this.gameState.get(path));
  }
  specialVictory(){this.gameState.set('flags.albumPhase3Complete',true);this.gameState.set('flags.albumAwaitingParent',true);this.gameState.set('flags.albumBattleComplete',true);this.battle.ended=true;this.transition('SPECIAL_VICTORY');this.gameState.update('defeatedBosses',(ids)=>ids.includes('album')?ids:[...ids,'album']);this.gameState.set('flags.albumSpecialVictory',true);this.gameState.set('player.hp',this.battle.player.hp);this.gameState.set('player.sp',this.battle.player.sp);this.clearBattleCheckpoint();this.saveManager.save();this.view.feedback?.('album-victory',{enemyId:'album',phaseId:this.battle.bossPhase?.id});this.view.showResult('特殊勝利','你與 ALBUM 約定：保存回憶之前，先詢問照片中的人。抗拒度不必歸零。');}
  exit(){ if(!this.battle?.ended)return; const battle=this.battle;const context=this.context;this.view.close();this.battle=null;this.context={};this.onExit?.(battle,context); }
}
