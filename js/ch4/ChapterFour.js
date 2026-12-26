import {begin,move,waves} from './Signal.js';
import {panel} from './Panel.js';
import {GAME_MODE} from '../core/GameMode.js';
export class ChapterFour{
 constructor(g){
  this.g=g;this.screen=g.root.querySelector('#signal-screen');
  g.root.querySelector('#ch4-start').addEventListener('click',()=>this.start());
  this.screen.addEventListener('click',e=>{
   const a=e.target.closest('[data-ping]')?.dataset.ping;
   if(a)this.act(a);
  });
 }
 get progress(){
  const c=this.g.state.get('activeFlow.ch4');
  if(c?.stage==='switch')c.fixed=c.fixed.map((locked,i)=>locked&&c.routes[i]===waves(c)[c.round].target[i]);
  return c;
 }
 save(c){this.g.state.set('activeFlow.ch4',c);this.g.saveManager.save()}
 start(replay=false){
  const g=this.g,s=g.state;
  if(!s.get('flags.ch3Complete'))return;
  if(this.progress&&!replay)return this.resume();
  if(replay){
   if(!s.get('flags.ch4Complete')||!window.confirm('重玩第四章？會備份目前進度，保留前三章。'))return;
   g.saveManager.backup();s.update('reflections',a=>a.filter(x=>x.id!=='ch4_reflection'));
   s.set('quests.ch4_signal',null);s.set('exploration.mapPositions.ch4_school',null);
  }
  s.set('chapter','CH4_SIGNAL');s.set('flags.ch4Complete',false);s.set('flags.ch4ReflectionComplete',false);
  s.set('activeFlow.reflection',null);s.set('activeFlow.ch4',begin());g.questManager.start('ch4_signal');this.resume();
 }
 resume(){
  const g=this.g,c=this.progress;
  g.chapterThree.hide();g.phoneManager.hide();this.screen.hidden=true;
  if(c.stage==='hall'){g.mapManager.enter('ch4_school');return}
  if(c.stage==='reflect'){g.startReflection('ch4_reflection');return}
  g.root.dataset.gameMode='signal';g.state.set('mode',GAME_MODE.MENU);g.state.set('playerMovementLocked',true);
  const same=this.screen.dataset.stage===c.stage;
  const focus=globalThis.document.activeElement?.dataset?.ping;
  this.screen.dataset.stage=c.stage;this.screen.innerHTML=panel(c);this.screen.hidden=false;
  if(!same)this.screen.scrollTop=0;
  if(same&&c.notice)this.screen.querySelector('[role=status]')?.scrollIntoView?.({block:'nearest'});
  const target=same&&focus?this.screen.querySelector('[data-ping="'+focus+'"]'):null;
  (target||this.screen.querySelector('h2'))?.focus?.({preventScroll:true});
 }
 act(a){
  const c=this.progress,g=this.g;
  if(!c)return;
  if(a==='menu'){this.screen.hidden=true;g.returnToMainMenu();return}
  if(a==='replay')return this.start(true);
  const prev=c.stage;
  if(!move(c,a))return;
  if(prev!==c.stage&&['compose','switch','reflect'].includes(c.stage)){
   g.state.set('activeFlow.ch4',c);g.questManager.advance('ch4_signal',c.stage);
  }
  this.save(c);this.resume();
 }
 complete(){
  const g=this.g,c=this.progress;
  if(c?.stage!=='reflect'||c.round!==3||!g.state.get('reflections').some(x=>x.id==='ch4_reflection'))return;
  c.stage='complete';g.state.set('activeFlow.reflection',null);g.state.set('chapter','CH4_COMPLETE');
  g.state.set('flags.ch4Complete',true);g.state.set('quests.ch4_signal.status','completed');
  g.state.set('quests.ch1_guidance',{currentStage:'ch4_complete',objective:'第四章已完成',status:'COMPLETED',completed:true,progress:1,maxProgress:1});
  g.audioManager.stopBGM({fade:500});this.save(c);this.resume();
 }
}
