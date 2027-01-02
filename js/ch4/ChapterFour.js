import {ArtGate} from '../core/ArtGate.js';
import {teamStart,move,waves,retaining} from './Signal.js';
import {panel} from './Panel.js';
import {GAME_MODE} from '../core/GameMode.js';
export class ChapterFour{
 constructor(g){
  this.trackArt=new ArtGate(['8','9-1','9-2','9-5','9-6','9-13','9-14','9-4','9-7','9-8','9-11','9-12','9-15','10-0','10-1','10-2','10-3','10-4','10-5']);
  this.finishArt=new ArtGate(['11','9-9']);
  this.networkArt=new ArtGate(['2']);
  this.g=g;this.screen=g.root.querySelector('#signal-screen');
  g.root.querySelector('#ch4-start').addEventListener('click',()=>this.start());
  globalThis.document?.addEventListener?.('keydown',e=>{
   if(this.screen.hidden||this.screen.dataset.stage!=='switch'||e.ctrlKey||e.altKey||e.metaKey)return;
   const a={arrowup:'up',arrowdown:'down',arrowleft:'left',arrowright:'right',w:'up',a:'left',s:'down',d:'right',e:'pass',p:'pause'}[e.key.toLowerCase()];
   if(e.key.toLowerCase()==='f'&&this.progress.round===2&&this.progress.team&&!e.repeat){e.preventDefault();this.act('dash');return}
   if(a){e.preventDefault();e.stopImmediatePropagation();if(!e.repeat||!['pass','pause'].includes(a))this.act(a)}
  },true);
  let touch=null;
  const cancel=()=>{clearTimeout(touch?.timer);touch=null};
  this.screen.addEventListener('pointerdown',e=>{
   cancel();
   const id=e.target.closest('[data-ping]')?.dataset.ping;
   if(!id?.startsWith('msg')||e.button!==0)return;
   touch={x:e.clientX,y:e.clientY,timer:setTimeout(()=>{
    cancel();this.suppressUntil=performance.now()+420;
    if(!this.screen.hidden&&this.progress.stage==='compose')this.act('hold'+id.at(-1));
   },500)};
  });
  this.screen.addEventListener('pointermove',e=>{if(touch&&Math.hypot(e.clientX-touch.x,e.clientY-touch.y)>10)cancel()});
  for(const type of ['pointerup','pointercancel','pointerleave'])this.screen.addEventListener(type,cancel);
  this.screen.addEventListener('contextmenu',e=>{if(e.target.closest('[data-ping^=msg]'))e.preventDefault()});
  this.screen.addEventListener('click',e=>{
   if(e.detail&&performance.now()<this.suppressUntil)return;
   const a=e.target.closest('[data-ping]')?.dataset.ping;
   if(a)this.act(a);
  });
 }
 get progress(){
  const c=this.g.state.get('activeFlow.ch4');
  if(c?.stage==='switch'&&!c.runner)c.runner={x:0,y:2,leg:0};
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
  s.set('activeFlow.reflection',null);s.set('activeFlow.ch4',{...teamStart(),legacy49:{
    asked:!!s.get('flags.photo_choice_ask_first'),
    location:(s.get('echo.posts')||[]).some(p=>p.location==='CURRENT_LOCATION'),
    league:!!s.get('activeFlow.ch3.active.league'),
    shared:!!s.get('activeFlow.ch3.shared'),
    chapters:[!!s.get('flags.ch1Complete'),!!s.get('echo.posts')?.length,!!s.get('activeFlow.ch3')]
   },assist:!!s.get('flags.repairedClue')});g.questManager.start('ch4_signal');this.resume();
 }
 resume(){
  clearTimeout(this.cueTimer);
  const g=this.g,c=this.progress;
  g.chapterThree.hide();g.phoneManager.hide();this.screen.hidden=true;
  if(c.stage==='hall'||c.stage==='walk'){
   const hall=g.data.scenes.find(s=>s.id==='ch4_school');
   hall.entities=hall.entities.filter(e=>e.id!=='ch4_track');
   hall.description=c.simPaused?'右上方找 RIN 接續模擬，或先陪其他夥伴準備。':c.stage==='walk'?'南側出口到操場。選做：左上找 KAI、左側看布告欄後找右側 MIO、右上陪 RIN。':'右上找 RIN。選做：左上協助 KAI、左側讀布告欄後找右側 MIO。';
   if(c.stage==='walk'){this.trackArt.prepare();this.finishArt.prepare()}else this.networkArt.prepare();
   if(c.stage==='walk')hall.entities.push({id:'ch4_track',type:'object',position:{x:15,y:19},displayLabel:c.simPaused?'SWITCH':'操場 ↓',interaction:{kind:'ch4',role:'track',prompt:c.simPaused?'按 E 取回模擬進度':'按 E 前往運動會操場'}});
   g.mapManager.enter('ch4_school');return
  }
  if(c.stage==='reflect'){g.startReflection('ch4_reflection');return}
  g.root.dataset.gameMode='signal';g.state.set('mode',GAME_MODE.MENU);g.state.set('playerMovementLocked',true);
  const sport=c.stage==='switch'&&c.round===2;
  const gate=sport?this.trackArt:['switch','boss49'].includes(c.stage)?this.networkArt:['quiet','complete'].includes(c.stage)?this.finishArt:null;
  if(sport||c.stage==='boss49')this.finishArt.prepare();
  if(gate&&!gate.ready){
   this.screen.hidden=false;
   this.screen.dataset.stage='loading';
   this.screen.dataset.world='other';
   if(gate.wait(this.screen,sport?'運動會跑道':gate===this.networkArt?'訊息模擬':'結局插圖',()=>this.resume())){
    this.screen.insertAdjacentHTML('beforeend','<button data-ping="menu">儲存 · 主選單</button>');
    return;
   }
  }
  const same=this.screen.dataset.stage===c.stage;
  const focus=globalThis.document.activeElement?.dataset?.ping;
  this.screen.dataset.world=c.stage==='switch'?(c.round===2?'sport':'network'):c.stage==='boss49'?'network':'other';this.screen.dataset.stage=c.stage;this.screen.innerHTML=panel(c);this.screen.hidden=false;
  if(c.stage==='after'||c.stage==='compose'&&c.notice)this.screen.querySelector('.ping44 footer')?.scrollIntoView?.({block:'nearest'});
  if(c.stage==='switch'&&(!c.team||c.round===2||c.tasks===1))this.armPass(c.runner);

  if(!same)this.screen.scrollTop=0;
  if(same&&c.notice)this.screen.querySelector('[role=status]')?.scrollIntoView?.({block:'nearest'});
  const target=same&&focus?this.screen.querySelector('[data-ping="'+focus+'"]'):null;
  (target||this.screen.querySelector('h2'))?.focus?.({preventScroll:true});
 }
 armPass(p){
  this.canPass=false;
  const cue=this.screen.querySelector('.baton-cue');
  if(!cue||p.paused||p.x!==8||p.y%2)return;
  const pulse=open=>{
   this.canPass=open;
   cue.dataset.open=String(open);
   this.screen.querySelector('.handoff')?.classList.toggle('pass-now',open);
   cue.textContent=this.screen.dataset.world==='network'?(open?(retaining(this.progress)?'現在保留！':'現在傳送！'):'等候同步…'):open?(p.steady?'輔助中 · 可交棒':'現在交棒！'):'等隊友伸手…';
   if(!p.steady)this.cueTimer=setTimeout(()=>pulse(!open),open?(this.progress.team?.pace?2550:1550):550);
  };
  pulse(!!p.steady);
 }
 act(a){
  const c=this.progress,g=this.g;
  if(!c)return;
  if(a==='menu'){clearTimeout(this.cueTimer);this.screen.hidden=true;g.returnToMainMenu();return}
  if(this.screen.dataset.stage==='loading')return;
  if(a==='replay')return this.start(true);
  const prev=c.stage;
  const before=c.stage==='switch'?{...c.runner}:null;
  if(before&&!before.paused&&a==='pass'&&before.x===8&&before.y===2*waves(c)[c.round].target[before.leg]&&!before.steady&&!this.canPass&&this.screen.querySelector('.baton-cue'))a='miss';
  const finish=before&&c.round===2&&a==='pass'&&!before.paused&&before.x===8&&before.y===2?this.screen.querySelector('.race-view')?.cloneNode?.(true):null;
  if(!move(c,a))return;
  if(prev!==c.stage&&['compose','switch','reflect'].includes(c.stage)){
   g.state.set('activeFlow.ch4',c);g.questManager.advance('ch4_signal',c.stage);
  }
  this.save(c);this.resume();
  if(!before||before.paused||c.stage==='walk'||this.screen.dataset.stage==='loading')return;
  const sprite=this.screen.querySelector('.carrier');
  if(a==='pass'&&c.stage==='quiet'){
   if(finish&&!globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches){
    finish.classList.add('finish45');finish.setAttribute('aria-hidden','true');
    const rin=finish.querySelector('.handoff .waiting.reach');
    if(rin)rin.src='assets/ch34/9-9.webp';
    this.screen.append(finish);setTimeout(()=>finish.remove(),1000);
   }
   const target=this.screen.querySelector('.baton-cue')||this.screen.querySelector('h2');
   target?.insertAdjacentHTML?.('afterbegin','<img class="race-icon" src="assets/ch34/10-4.webp" alt="交棒成功">');
  }else if(c.round===2&&(a==='miss'||c.notice.startsWith('換條'))){
   this.screen.querySelector('.baton-cue')?.insertAdjacentHTML?.('afterbegin','<img class="race-icon" src="assets/ch34/10-5.webp" alt="再試一次">');
  }else if(sprite?.animate&&['up','down','left','right'].includes(a)&&!globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches){
   const cell=sprite.parentNode.getBoundingClientRect(),x=(before.x-c.runner.x)*cell.width,y=(before.y-c.runner.y)*cell.height;
   sprite.animate([{transform:'translate('+x+'px,'+y+'px)'},{transform:'translate('+x/2+'px,'+(y/2-4)+'px)'},{transform:'translate(0,0)'}],{duration:145,easing:'ease-out'});
  }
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
