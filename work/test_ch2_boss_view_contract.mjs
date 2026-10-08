import assert from 'node:assert/strict';
import {GameState} from '../js/core/GameState.js';
import {SaveManager} from '../js/managers/SaveManager.js';
import {NullBossManager} from '../js/managers/NullBossManager.js';
import {NullBossView,narrativePages} from '../js/views/NullBossView.js';
import {narrativeEventLines} from '../js/final/NullBossNarrative.js';

// An event/element stub, not a layout engine. Real-browser visual/reload checks
// remain required; this exercises production view methods and click handlers.
class Element {
  constructor(){
    this.children=[];this.dataset={};this.events=new Map();this.queries=new Map();
    this.style={setProperty(){}};this.attributes=new Map();
    const classes=new Set();
    this.classList={add:(...v)=>v.forEach(x=>classes.add(x)),remove:(...v)=>v.forEach(x=>classes.delete(x)),contains:x=>classes.has(x),toggle:(x,on)=>on?classes.add(x):classes.delete(x)};
  }
  append(...children){this.children.push(...children);}
  replaceChildren(...children){this.children=[...children];}
  setAttribute(key,value){this.attributes.set(key,String(value));}
  removeAttribute(key){this.attributes.delete(key);}
  querySelector(selector){if(!this.queries.has(selector))this.queries.set(selector,new Element());return this.queries.get(selector);}
  querySelectorAll(selector){return selector==='.null-boss-directions button'?this.querySelector('.null-boss-directions').children:selector==='img'?this.children:[];}
  addEventListener(event,fn){this.events.set(event,fn);}
  click(){if(!this.disabled)return this.events.get('click')?.({target:this});}
}
globalThis.document={baseURI:'http://localhost/',hidden:false,createElement:()=>new Element(),createElementNS:()=>new Element(),addEventListener(){}};
globalThis.window={addEventListener(){}};
const frames=new Map();let frameId=0;
globalThis.requestAnimationFrame=callback=>{frames.set(++frameId,callback);return frameId;};
globalThis.cancelAnimationFrame=id=>frames.delete(id);

assert.deepEqual(narrativePages(['資料輪廓：\n第一句。\n第二句。','PLAYER：\n回應。']),['資料輪廓：第一句。','第二句。','PLAYER：回應。']);
assert.deepEqual(narrativePages([]),[]);

const plan={profileMaxStability:80,round1:[{id:'photo',type:'PHOTO',state:'EXPLICIT'},{id:'time',type:'TIME',state:'CONTEXTUAL'}],round2:[],connections:[]};
for(const event of ['round1_start','round2_start','round3_start','first_contextual_connection','background_without_location','first_unresolved_connection','stability_midpoint','pre_resolution','tag_audience']){
  const lines=narrativeEventLines(event,plan),pages=narrativePages(lines);
  assert.ok(pages.length>0,event);
  assert.equal(pages.join(''),lines.join('').replaceAll('\n',''),`${event}: every existing utterance survives pagination`);
  assert.ok(pages.every(page=>!page.includes('\n')),`${event}: one utterance per page`);
}

function makeSession(storage,load=false){
  const state=new GameState(),saves=new SaveManager(state,storage);
  if(load)saves.load();
  const boss=new NullBossManager({root:new Element(),state,saveManager:saves,onExit(){}});
  // Field rendering is tested separately; retain the real phase, narration and
  // controls here so Continue cannot be accidentally replaced by a test callback.
  boss.view.render=()=>{};
  return{state,saves,boss};
}

for(const round of [1,2,3]){
  let raw=null;
  const storage={getItem:()=>raw,setItem:(_key,value)=>{raw=value;}};
  const first=makeSession(storage);
  first.boss.open({round,phase:'PLAYER',plan:structuredClone(plan)},'assets/maps/data-world.svg');
  const pages=narrativePages(narrativeEventLines(`round${round}_start`,plan));
  assert.equal(first.boss.view.screen.querySelector('.null-boss-response').textContent,pages[0]);
  first.boss.view.action.click();
  assert.equal(first.boss.phase,'PLAYER','reading another utterance must not start the field');
  assert.equal(first.boss.narrativePaused,true);
  assert.equal(JSON.parse(raw).state.activeFlow.nullBoss.narrative.pending.page,1);

  // Fresh objects + serialized payload: no live flow/view references are reused.
  const restored=makeSession(storage,true);
  const savedFlow=restored.state.get('activeFlow.nullBoss');
  restored.boss.open(savedFlow,'assets/maps/data-world.svg');
  assert.notEqual(restored.boss,first.boss);
  assert.equal(restored.boss.view.screen.querySelector('.null-boss-response').textContent,pages[1],`round ${round}: resume the saved utterance`);
  assert.equal(restored.boss.flow.narrative.fired.filter(event=>event===`round${round}_start`).length,1,'restoring must not duplicate the transition event');
  for(let index=2;index<pages.length;index++){
    restored.boss.view.action.click();
    assert.equal(restored.boss.phase,'PLAYER');
    assert.equal(restored.boss.view.screen.querySelector('.null-boss-response').textContent,pages[index]);
  }
  restored.boss.view.action.click();
  assert.equal(restored.boss.phase,'DODGE','the final Continue starts the real field');
  assert.equal(restored.boss.narrativePaused,false);
  assert.equal(restored.boss.flow.narrative.pending,null);
  assert.equal(restored.boss.view.action.disabled,true,'Continue cannot double-start an active field');
  assert.equal(frames.size,1,'exactly one field loop is queued');
  const originalFrame=restored.boss.frame;
  restored.boss.view.action.click();
  assert.equal(restored.boss.frame,originalFrame);
  assert.equal(JSON.parse(raw).state.activeFlow.nullBoss.phase,'PLAYER','moving hazards retain the existing safe resume boundary');
  restored.boss.stop();first.boss.stop();
}

// A short or older saved page index must still expose a usable final Continue.
const view=new NullBossView(new Element());
view.showNarrative(['第一句。','最後一句。'],'test',1000);
assert.equal(view.narrativeIndex,1);
assert.equal(view.advanceNarrative(),false);
view.showNarrative(['第一句。','最後一句。'],'test',-9);
assert.equal(view.narrativeIndex,0);

// Collapse must expose an empty gauge and enable return only after its visual
// boundary completes; a displayed zero with a filled gauge is contradictory.
view.phase('PLAYER',3);
view.beginCollapse({profileMaxStability:80});
assert.equal(view.screen.querySelector('.null-stability-meter').value,0,'collapse status and visual gauge agree');
assert.equal(view.action.disabled,true);
assert.equal(view.action.hidden,true);
view.completeCollapse();
assert.equal(view.action.disabled,false);
assert.equal(view.action.hidden,false);
assert.equal(view.action.textContent,'回到資料世界');
console.log('CH2 BOSS VIEW: utterances, Continue sequencing, serialized page restore, no duplicate transition/loop, collapse gauge — PASS');
