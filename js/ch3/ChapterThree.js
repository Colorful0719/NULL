import {apply,newFlight,outcome} from './Flight.js';
import {FlightView} from '../views/FlightView.js';
import {GAME_MODE} from '../core/GameMode.js';

const scene='ch3_school',quest='ch3_data';
export class ChapterThree {
 constructor(game){
  this.game=game;
  this.view=new FlightView(game.root,a=>this.act(a));
  const bind=(id,cb)=>game.root.querySelector('#'+id).addEventListener('click',cb);
  bind('ch3-start',()=>this.start());
  bind('ch3-menu',()=>this.menu());
  bind('ch3-replay',()=>this.start(true));
  bind('flight-pause',()=>this.menu());
 }
 get progress(){const c=this.game.state.get('activeFlow.ch3');return c?.active?.gps?{...c,active:{...c.active,gps:false}}:c}
 store(c){this.game.state.set('activeFlow.ch3',c);this.game.saveManager.save()}
 start(replay=false){
  const g=this.game;
  if(!g.state.get('flags.ch2Complete'))return;
  if(this.progress&&!replay)return this.resume();
  if(replay){
   if(!g.state.get('flags.ch3Complete')||!window.confirm('重新遊玩第三章？本章紀錄與反思將重新開始，前兩章會保留。'))return;
   g.saveManager.backup();
   g.state.update('reflections',list=>list.filter(x=>x.id!=='ch3_reflection'));
   g.state.set('quests.ch3_data',null);
   g.state.set('exploration.mapPositions.ch3_school',null);
  }
  g.state.set('flags.ch3ReflectionComplete',false);
  g.state.set('flags.ch3Complete',false);
  g.state.set('chapter','CH3_DATA');
  g.state.set('activeFlow.dialogue',null);
  g.state.set('activeFlow.reflection',null);
  g.state.set('activeFlow.ch3',newFlight());
  g.questManager.start(quest);
  this.resume();
 }
 hide(){
  this.view.close();
  const g=this.game;
  for(const id of ['title-screen','ch2-complete-screen','ch3-complete-screen','map-screen','quest-notification','dialogue-scene','reflection-screen']){
   g.root.querySelector('#'+id).hidden=true;
  }
 }
 menu(){
  this.hide();this.game.returnToMainMenu();
 }
 resume(){
  const g=this.game,c=this.progress;
  this.hide();
  if(c.stage==='complete')return this.complete();
  if(c.stage==='reflect')return g.startReflection('ch3_reflection');
  if(['intro','meet','find','end'].includes(c.stage)){
   const pending=g.state.get('activeFlow.dialogue');
   this.map();
   if(pending?.context?.kind==='ch3')return this.talk(pending.context.role);
   if(['intro','end'].includes(c.stage))this.talk(c.stage);
   return;
  }
  this.panel();
 }
 map(){
  this.view.close();
  const g=this.game;
  g.data.scenes.find(x=>x.id===scene).description=this.progress.stage==='find'?'到走廊右上方，找 MIO 左邊的 RIN。':'到走廊右上方找 MIO。';
  g.mapManager.enter(scene);
 }
 interact(role){
  if(role==='mio'&&this.progress.stage==='find')role='after';
  if(role==='rin'&&this.progress.stage!=='find')role='wait';
  this.talk(role);return '';
 }
 talk(role){
  const g=this.game;
  g.root.querySelector('#quest-notification').hidden=true;
  const ctx={kind:'ch3',role,overlay:true,returnContext:{sceneId:scene,position:{...g.mapManager.position},facing:g.state.get('exploration.facing')}};
  g.dialogueManager.start('ch3_'+role,'校園走廊',ctx);
 }
 finish(role){
  const g=this.game,c=this.progress;
  g.state.set('activeFlow.dialogue',null);g.state.set('exploration.returnContext',null);
  if(role==='intro')c.stage='meet';
  if(role==='kai')c.kaiGuide=true;
  if(role==='mio')c.stage='reward';
  if(role==='rin'){
   c.stage=c.audit?'archive':'sort';
   c.room={x:3,y:3,found:[]};
  }
  if(role==='end')c.stage='reflect';
  this.store(c);
  if(role==='mio'||role==='rin'){
   g.questManager.advance(quest,role==='mio'?'play':'audit');
   return this.panel();
  }
  if(role==='end'){
   g.questManager.advance(quest,'reflect');this.hide();g.startReflection('ch3_reflection');return;
  }
  this.map();
 }
 panel(){
  const g=this.game;
  g.root.querySelector('#map-screen').hidden=true;
  g.root.querySelector('#quest-notification').hidden=true;
  g.state.set('mode',GAME_MODE.MENU);g.state.set('playerMovementLocked',true);
  g.root.dataset.gameMode='flight';this.view.render(this.progress);
 }
 act(a){
  const c=this.progress;
  if(!c||!apply(c,a))return;
  this.store(c);
  if(c.stage==='find'){this.game.questManager.advance(quest,'trace');this.map();return}
  if(c.stage==='end'){this.map();this.talk('end');return}
  this.panel();
 }
 complete(){
  const g=this.game,c=this.progress;
  if(c.broken!==3||!g.state.get('reflections').some(x=>x.id==='ch3_reflection')||!['reflect','complete'].includes(c.stage))return;
  c.stage='complete';g.state.set('chapter','CH3_COMPLETE');g.state.set('flags.ch3Complete',true);
  g.state.set('quests.ch3_data.status','completed');
  g.state.set('quests.ch1_guidance',{discovered:true,currentStage:'ch3_complete',status:'COMPLETED',completed:true,objective:'第三章已完成',progress:1,maxProgress:1});
  const result=outcome(c);
  g.state.set('activeFlow.reflection',null);g.state.set('mode',GAME_MODE.MENU);g.state.set('playerMovementLocked',true);
  g.root.dataset.gameMode='ch3-complete';this.hide();
  const screen=g.root.querySelector('#ch3-complete-screen');
  screen.hidden=false;
  g.root.querySelector('#ch3-recap').textContent='三趟配送共 '+c.steps+' 步。救援 '+(c.rescues?.length||0)+' 艘小艇。'+(c.rescues?.length===3?'取得極光船！':'')+(c.gold?'你用代號換了金船。':'你沒有提供代號。')+result.notice+result.port+result.league;
  g.audioManager.stopBGM({fade:500});this.store(c);
 }
}
