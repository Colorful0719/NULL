import {registerHooks} from 'node:module';
import fs from 'node:fs';
import assert from 'node:assert/strict';
const noop=()=>{},db=new Map(),storage={getItem:k=>db.get(k)??null,setItem:(k,v)=>db.set(k,v),removeItem:k=>db.delete(k)};
const el={dataset:{},addEventListener:noop,removeEventListener:noop,querySelector:()=>el,querySelectorAll:()=>[],classList:{toggle:noop,contains:()=>false,add:noop,remove:noop},style:{},setAttribute:noop};
let frame;
Object.assign(globalThis,{document:{...el,documentElement:el},window:{...el,localStorage:storage,matchMedia:()=>el},localStorage:storage,requestAnimationFrame:f=>(frame=f,1),cancelAnimationFrame:noop,setInterval:noop,Image:class{},TestView:class{constructor(){return new Proxy({action:el,screen:el,interact:el,transition:f=>f(),showMessage:t=>console.log('提示',t),isTyping:()=>false},{get:(o,k)=>o[k]??noop})}}});
registerHooks({load(url,ctx,next){
 let match=url.match(/views\/(\w+View)\.js/);
 if(match)return {format:'module',shortCircuit:true,source:(match[1]==='PhoneView'?fs.readFileSync(new URL(url),'utf8').split('export class')[0]:'')+'export const '+match[1]+'=globalThis.TestView;'};
 return next(url,ctx);
}});
const {Game}=await import('../js/core/Game.js'),{InteractionSystem}=await import('../js/systems/InteractionSystem.js');
const low=process.argv.includes('--low');
async function verifyReload(label,check){
 const old=new Map(db),oldFrame=frame;
 try{
 const copy=new Game({...el,dataset:{}});copy.dataLoader.fetchImpl=g.dataLoader.fetchImpl;copy.audioManager=g.audioManager;
 await copy.initialize();copy.handleAction('continue');assert(check(copy),label);console.log('讀檔 OK',label);
 }finally{db.clear();for(const [k,v] of old)db.set(k,v);frame=oldFrame}
}
const g=new Game(el),s=g.state;
g.dataLoader.fetchImpl=async url=>new Response(fs.readFileSync(new URL('../'+url,import.meta.url)));
g.audioManager=new Proxy({},{get:()=>noop});
await g.initialize();
const m=g.mapManager,d=g.dialogueManager,b=g.battleManager,mem=g.memoryManager;
g.handleAction('start');g.guidanceManager.finishIntro();
let prefer,steps=0;
function settle(){
 for(let i=0;i<80;i++){
 if(g.guidanceManager.modalOpen)g.guidanceManager.closeModal();
 if(d.dialogue){
 console.log('對話',d.dialogue.id,d.dialogue.choices?.join(',')||'');
 while(!d.complete&&d.lineIndex<d.lines.length)d.next();
 if(!d.complete){const options=d.dialogue.choices;d.select(g.data.choices.find(c=>c.id===(options.includes(prefer)?prefer:options[0])))}
 d.finish();continue;
 }
 if(mem.memory){console.log('回憶',mem.memory.id);mem.investigate();while(mem.memory){mem.select(mem.memory.questions[mem.questionIndex].correct);assert(mem.submit());mem.next()}continue}
 if(b.battle){
 console.log('戰鬥',b.battle.enemy.id,b.battle.phaseLimit);
 for(let t=0;t<40&&!b.battle.ended;t++)b.act(b.battle.phaseLimit==='phase_3_profile'?low?'ATTACK':['OBSERVE','COUNTER','ASK_FIRST'][t]??'ATTACK':b.battle.isBoss?'COMMUNICATE':'ATTACK');
 console.log(b.battle.phase,b.battle.player.hp);assert(b.battle.ended);const retry=b.battle.phase==='DEFEAT'&&b.battle.isBoss;b.exit();if(retry){assert.equal(s.get('player.hp'),100);assert(m.refreshInteraction()?.id==='album_phase1_event');m.interact()}continue}
 return;
 }
 throw Error('loop');
}
const dirs=[[0,-1,'up'],[0,1,'down'],[-1,0,'left'],[1,0,'right']];
function go(id,pause=false){
 settle();console.log(m.scene?.id,'→',id,s.get('mode'));
 const scene={...m.scene,entities:m.scene.entities.filter(e=>m.isEntityVisible(e)&&(!e.interaction?.requiredFlag||e.interaction.kind==='talk'||s.get('flags.'+e.interaction.requiredFlag)))};
 const queue=[[m.position,s.get('exploration.facing'),[]]],seen=new Set();
 for(const [p,f,path] of queue){
 const key=[p.x,p.y,f].join();if(seen.has(key))continue;seen.add(key);
 if(InteractionSystem.findTarget(scene,p,f)?.id===id){
 for(const [x,y] of path){m.move(x,y);steps++;settle()}
 assert.equal(m.refreshInteraction()?.id,id);assert(m.interact());if(!pause)settle();return;
 }
 for(const dir of dirs){const [x,y,face]=dir,n={x:p.x+x,y:p.y+y};queue.push([!m.isValidPosition(n)||m.isCollision(n)?p:n,face,[...path,dir]])}
 }
 throw Error('unreachable '+id);
}
function route(str){for(const id of str.split(' '))go(id)}
settle();
route('home_to_neighborhood neighborhood_to_photo_street photo_street_to_school_front school_front_to_school_interior school_interior_to_memory_gallery');assert.equal(m.scene.id,'school_interior');if(!low){go('school_rin');
const puzzle=g.puzzleManager;
assert(puzzle.isPhotoInspection());
function pick(n){puzzle.toggle('PHOTO-0'+n);assert(puzzle.submit())}
pick(1);pick(3);
await verifyReload('相簿證據',c=>c.puzzleManager.picks.length===2);
pick(4);puzzle.retry();puzzle.toggle('school');assert(!puzzle.submit());puzzle.retry();pick(1);pick(5);puzzle.retry();puzzle.toggle('school');assert(puzzle.submit());puzzle.exit();settle();
assert(s.get('sideQuests.rinPhotoInspection.completed'));}
route('school_kai school_interior_to_memory_gallery gallery_keeper memory_family memory_school memory_shared gallery_keeper gallery_to_album_room album_phase1_event album_phase1_event album_phase1_event');
console.log(s.get('mode'),steps);

assert.equal(Boolean(s.get('flags.albumSpecialVictory')),!low);
await verifyReload('ALBUM',c=>c.state.get('flags.albumPhase3Complete')&&!c.battleManager.battle);
route('album_room_to_gallery home_parent');
function reflect(){
 const r=g.reflectionManager;console.log('反思',r.definition.id);
 for(const q of r.definition.questions)r.answers[q.id]=q.options[0].id;
 assert(r.submit());r.exit();
}
reflect();const summary=g.summaryManager;while(summary.index<summary.slides.length-1)summary.next();summary.menu();
g.guidanceManager.finishChapter2Opening();
g.phoneManager.open();g.phoneManager.selectReply('A');g.phoneManager.close();
route('home_to_neighborhood ch2_mio ch2_photo_spot ch2_photo_spot_mio');
console.log(s.get('mode'),steps);

const e=g.echoManager;assert(e.select('location',low?'NO_LOCATION':'CURRENT_LOCATION'));e.publish();settle();console.log(m.scene.id,s.get('mode'));

function walk(n){
 for(let i=0;i<n;i++){
 const p=m.position;
 const dir=dirs.find(([x,y])=>m.isValidPosition({x:p.x+x,y:p.y+y})&&!m.isCollision({x:p.x+x,y:p.y+y}));
 assert(m.move(...dir.slice(0,2)));steps++;settle();
 }}
walk(5);assert(s.get("flags.ch2EchoReactionAvailable"));g.phoneManager.open();settle();go('ch2_mio');
console.log(s.get('flags.ch2LookingForMioEligible'),m.position);
if(s.get('flags.ch2LookingForMioEligible')){
 go('ch2_meeting_point');
 for(let k=1;k<40&&!d.dialogue;k++)m.roamingNpcs.tick(k*1000);
 settle();go('ch2_mio');
}
await Promise.resolve();settle();console.log(s.get('quests.ch2_explore_event.stageId'));

assert.equal(s.get('flags.ch2ConsequenceRoute'),low?'lower':'high');
if(!low)assert(s.get('flags.mioConsequenceReported'));
go('ch2_act2_photo_booth');assert(e.session);if(low)e.select('audience','PRIVATE');e.publish();settle();
walk(5);assert(s.get("flags.ch2Act3AnnouncementComplete"));console.log(s.get('quests.ch2_explore_event.stageId'));
prefer='ch2_consent_ask_first';go('ch2_group_photo_area');if(!low){
 prefer='ch2_consent_change_audience';e.select('audience','PUBLIC');e.publish();settle();
 assert(s.get('flags.consentConflictUnresolved'));
 e.select('audience','FRIENDS');
 await verifyReload('ECHO',c=>c.echoManager.session?.editPostId&&c.echoManager.session.audience==='FRIENDS');
}
e.publish();settle();assert.equal(s.get('echo.posts').length,3);assert(!s.get('flags.consentConflictUnresolved'));
assert(g.isCh2FinalEntryEligible());go('ch2_community_to_neighborhood');console.log(s.get('activeFlow.finalEntry'));

go('ch2_final_photo_keeper');
await verifyReload('資料世界',c=>c.mapManager.scene.id==='ch2_final_data_world');
for(const [index,f] of g.ch2FinalFragmentModel.fragments.entries()){
 const id='ch2_fragment_'+f.id.replaceAll('.','_');
 go(id,true);assert.equal(d.dialogue.id,id);
 if(!index)await verifyReload('閱讀碎片',c=>c.dialogueManager.dialogue?.id===id);
 settle();
}
assert(s.get('flags.ch2FinalNorthConvergenceReady'));

const timers=[];globalThis.setTimeout=cb=>timers.push(cb);go('ch2_final_convergence');while(timers.length)timers.shift()();settle();assert(s.get('flags.ch2NullDialogueComplete'));

assert.equal(s.get('quests.ch1_album_path.status'),'completed');
s.set('quests.ch1_album_path.status','active');g.saveManager.save();
await verifyReload('舊存檔任務修復',c=>c.state.get('quests.ch1_album_path.status')==='completed');
s.set('quests.ch1_album_path.status','completed');g.saveManager.save();
go('ch2_final_null');const boss=g.nullBossManager;
assert(boss);
await verifyReload('終戰',c=>c.nullBossManager?.flow.round===1);
let rounds=new Set();
for(let i=0;i<7500&&boss.phase!=='COMPLETE';i++){
 rounds.add(boss.flow.round);
 if(boss.narrativePaused){if(boss.flow.round===3&&boss.phase==='PLAYER')await verifyReload('第三回合',c=>c.nullBossManager?.flow.round===3);boss.resumeNarrative();continue}
 if(boss.phase==='PLAYER'){boss.startDodge();continue}
 const field=boss.field;
 if(!low&&(boss.flow.links?.length??0)<boss.flow.round){
   const card=boss.linkCards()[0],time=field.time;boss.breakLink(card.id);assert(field.time>time);boss.breakLink(card.id);assert.equal(boss.flow.links.length,boss.flow.round);
 }
 boss.keys.clear();
 if(field.inNodeRange)boss.interactNode();
 else if(field.node){
 const dx=field.node.x-field.player.x,dy=field.node.y-field.player.y;
 if(Math.abs(dx)>5)boss.keys.add(dx>0?'ArrowRight':'ArrowLeft');
 if(Math.abs(dy)>5)boss.keys.add(dy>0?'ArrowDown':'ArrowUp');
 }
 frame(i*40);
}
console.log('終戰',boss.phase,boss.flow.round,boss.field?.resolvedNodes);
assert.equal(rounds.size,3);assert.equal(boss.phase,'COMPLETE');
while(timers.length)timers.shift()();
boss.exit();settle();go('ch2_final_photo_keeper');assert.equal(g.reflectionManager.definition.id,'ch2_data_profile_reflection');reflect();settle();
console.log(s.get('chapter'),s.get('flags.ch2Complete'),steps);
assert(s.get('flags.ch2Complete'));assert.equal(s.get('chapter'),'CH2_COMPLETE');
assert.equal(s.get('reflections').length,2);assert.deepEqual(boss.field.resolvedNodes,[1,2,3]);
await verifyReload('第二章完成',c=>c.root.dataset.gameMode==='ch2-complete');
console.log('PASS',low?'LOW':'HIGH',steps);

const {path:flightPath,routes}=await import('../js/ch3/Flight.js');
const ch=g.chapterThree;
ch.start();settle();
assert.equal(m.scene.id,'ch3_school');
assert.equal(ch.progress.stage,'meet');
await verifyReload('第三章走廊',copy=>copy.mapManager.scene.id==='ch3_school');
route('ch3_kai ch3_board ch3_rin ch3_mio');
function action(a,stage){
 ch.act(a);assert.equal(ch.progress.stage,stage,a);
}
action(low?'skip':'gold','gps');
action(low?'manual':'allow',low?'port':'fly');
if(low)action('星礁','fly');
action('reset','fly');
for(let i=0;i<3;i++){
 const moves=flightPath(routes[i],ch.progress.pos);assert(moves?.length);
 for(const move of moves)ch.act(move);
 console.log('送達',i+1,ch.progress.steps);
 if(i===0)action(low?'deny':'allow','fly');
 if(i===1)await verifyReload('配送途中',copy=>copy.chapterThree.progress.round===2&&copy.root.dataset.gameMode==='flight');
}
action(low?'keep':'share','receipt');action('back','find');
go('ch3_rin');
assert.equal(ch.progress.stage,'archive');
for(const d of 'wwaaaddddddaaaw')ch.act(({w:'up',a:'left',d:'right'})[d]);
action('file0-2','files');assert.equal(ch.progress.answers.length,0);
action('file1-2','files');action('file2-1','files');action('file0-0','desk');
action('finish','desk');action('off-book','desk');if(!low){action('off-alias','desk');action('off-notify','desk');assert(ch.progress.active.league)}
action('league','desk');await verifyReload('雙站查案',copy=>copy.chapterThree.progress.page==='league');
if(!low)action('off-league','desk');
action('finish','proof');action('link0-0','proof');assert.equal(ch.progress.broken,0);
action('link2-2','proof');await verifyReload('RELAY',copy=>copy.chapterThree.progress.broken===1);
action('link0-1','proof');action('link1-0','clear');action('leave','end');settle();assert.equal(ch.progress.stage,'reflect');
assert.equal(g.reflectionManager.definition.id,'ch3_reflection');reflect();
assert.equal(s.get('chapter'),'CH3_COMPLETE');assert(s.get('flags.ch2Complete'));
assert.equal(s.get('reflections').length,3);
assert(s.get('quests.ch1_guidance.completed'));assert.equal(s.get('quests.ch3_data.status'),'completed');
ch.menu();await verifyReload('第三章完成',copy=>copy.root.dataset.gameMode==='ch3-complete');
window.confirm=()=>true;
const prevSave=new Map(db);
const replayCopy=new Game({...el,dataset:{}});replayCopy.dataLoader.fetchImpl=g.dataLoader.fetchImpl;replayCopy.audioManager=g.audioManager;
await replayCopy.initialize();replayCopy.saveManager.load();replayCopy.chapterThree.start(true);
assert.equal(replayCopy.chapterThree.progress.stage,'intro');assert.equal(replayCopy.state.get('reflections').length,2);
db.clear();for(const [k,v] of prevSave)db.set(k,v);
const four=g.chapterFour;
four.start();assert.equal(four.progress.stage,'invite');
const ping=a=>four.act(a);
ping('go');assert.equal(m.scene.id,'ch4_school');
if(!low){for(const k of ['kai','board','mio']){go('ch4_'+k);assert.equal(four.progress.stage,k);ping('back')}}
go('ch4_rin');assert.equal(four.progress.stage,'compose');
if(low){ping('rin');ping('mio');ping('mode2');ping('to0')}else ping('mode1');
ping('preview');await verifyReload('收件預覽',copy=>copy.chapterFour.progress.stage==='preview');
ping('edit');ping('preview');ping('send');ping('talk');
if(!low){ping('withdraw');assert(four.progress.copied&&!four.progress.removed);ping('remove')}
ping('boss');assert.equal(four.progress.stage,'switch');ping('announce');ping('steady');ping('pass');assert.equal(four.progress.round,0);
await verifyReload('SWITCH',copy=>copy.chapterFour.progress.tries===1);
for(const v of [1,2,0,1]){
 if(four.progress.tasks===2){ping('keep');assert.equal(four.progress.stage,'doneSim');ping('returnHall')}
 if(four.progress.stage==='walk'){assert.equal(four.progress.round,2);await verifyReload('回校園',copy=>copy.chapterFour.progress.stage==='walk');go('ch4_track')}
 for(const step of ['down','right','right','right','right','up','right','up','right','right',...(v===0?['up']:v===2?['down','down','down']:['down']),'right','pass'])ping(step);
}
assert.equal(four.progress.stage,'quiet');ping('final');const beat=()=>ping(['cover','contain','revoke'][four.progress.jam]);beat();await verifyReload('殘影核心',copy=>copy.chapterFour.progress.seals.length===1);beat();beat();assert(four.progress.secured);ping('reflect');assert.equal(g.reflectionManager.definition.id,'ch4_reflection');
reflect();assert.equal(s.get('chapter'),'CH4_COMPLETE');assert.equal(s.get('reflections').length,4);assert(s.get('flags.ch3Complete'));
ping('menu');await verifyReload('第四章完成',copy=>copy.chapterFour.progress.stage==='complete');
ping('replay');assert.equal(four.progress.stage,'invite');assert.equal(s.get('reflections').length,3);
console.log('CH4 PASS',low?'留在私訊':'截圖、收回、刪除副本');

assert.equal(ch.progress.stage,'complete');
console.log('CH3 PASS',low?'拒絕選填、手動選港、不傳遞':'提供代號、允許權限、參賽後分別刪除');
