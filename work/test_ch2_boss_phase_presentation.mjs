import assert from 'node:assert/strict';
import {NullBossField,FIELD,PACING,segmentDistance} from '../js/final/NullBossField.js';
import {buildNullBossSemanticPlan} from '../js/final/NullBossSemantics.js';

const highSnapshot={fragments:[
  {id:'photo',type:'PHOTO',explicit:true},
  {id:'time',type:'TIMING',explicit:true},
  {id:'location',type:'LOCATION',explicit:true},
  {id:'tag',type:'TAG',explicit:true},
  {id:'audience',type:'AUDIENCE',explicit:true},
  {id:'background',type:'BACKGROUND_CLUE',explicit:false}
],connections:[
  {from:'photo',to:'time',relation:'photo_time'},
  {from:'photo',to:'location',relation:'photo_location'},
  {from:'photo',to:'tag',relation:'photo_tag'},
  {from:'photo',to:'audience',relation:'photo_audience'}
]};
const plans=[['low',buildNullBossSemanticPlan({fragments:[],connections:[]})],['high',buildNullBossSemanticPlan(highSnapshot)]];
const advance=(field,seconds)=>{for(let i=0;i<Math.ceil(seconds/.05);i++)field.step(.05);};

assert.deepEqual([PACING[1],PACING[2],PACING[3],PACING.storm],[35,45,60,15],'phase durations are unchanged');
for(const [route,plan] of plans){
  const original=JSON.stringify(plan);
  const first=new NullBossField(1,plan);let firstDone=false;const shown=new Set();
  for(let i=0;i<Math.ceil(PACING[1]/.05)+2&&!firstDone;i++){
    firstDone=first.step(.05);
    assert(first.objects.length<=4,`${route}: first phase remains sparse`);
    assert(new Set(first.objects.map(o=>o.semantic)).size<=2,`${route}: only one main type plus its transition`);
    assert.equal(first.network.length,0,`${route}: first phase introduces no links`);
    for(const object of first.objects){shown.add(object.semantic);assert(plan.round1.some(type=>type.id===object.sourceId&&type.state===object.state));}
  }
  assert(firstDone,`${route}: phase one completes`);
  assert.equal(shown.size,new Set(plan.round1.map(type=>type.type)).size,`${route}: all planned first-phase types appear`);

  const second=new NullBossField(2,plan);const observed=new Set();let secondDone=false;
  for(let i=0;i<Math.ceil(PACING[2]/.05)+2&&!secondDone;i++){
    secondDone=second.step(.05);
    assert(second.network.length<=second.connectionLimit,`${route}: connections remain bounded`);
    for(const link of second.network){
      const canonical=plan.connections.find(p=>p.fromId===link.fromId&&p.toId===link.toId);
      assert(canonical,`${route}: link is supported by the current semantic plan`);
      assert.equal(link.state,canonical.state);assert.equal(link.relation,canonical.relation);
      observed.add(link.state);
      assert(link.a.y<220&&link.b.y<220,`${route}: bottom refuge remains open`);
      assert.equal(link.active,second.clock>=link.warningUntil,`${route}: preview is not an active hazard`);
    }
  }
  assert(secondDone,`${route}: phase two completes`);assert(observed.size>0,`${route}: links actually appear`);
  if(route==='low')assert.deepEqual([...observed],['UNRESOLVED'],'low-disclosure links do not invent disclosed facts');
  else {assert(observed.has('EXPLICIT'));assert(observed.has('CONTEXTUAL'));}

  const collision=new NullBossField(2,plan);collision.spawnConnection();const link=collision.network[0];
  assert(link,'a semantic connection can form');collision.player={x:(link.a.x+link.b.x)/2,y:(link.a.y+link.b.y)/2};
  assert.equal(segmentDistance(collision.player,link.a,link.b),0);
  advance(collision,.9);assert.equal(collision.contactsThisPhase,0,'connection preview is safe');
  const contacts=[];for(let i=0;i<3;i++){collision.step(.05);if(collision.lastContact)contacts.push(collision.lastContact);}
  assert.equal(contacts[0]?.semantic,'CONNECTION','the link itself is a movement hazard');

  const third=new NullBossField(3,plan);advance(third,60.2);
  assert.equal(third.storm,false,`${route}: waiting cannot skip deliberate nodes`);
  assert.equal(third.resolvedNodes.length,0);
  assert.equal(third.interact(),false,`${route}: distant interaction is rejected`);
  for(let i=1;i<=3;i++){
    third.updateNode();assert.equal(third.node.id,i);
    assert(!third.objects.some(o=>third.inAccessLane(o,o.r+FIELD.radius)),`${route}: node approach is clear`);
    assert(!third.network.some(n=>third.crossesAccessLane(n.a,n.b)),`${route}: links do not seal node approach`);
    third.player={x:third.node.x,y:third.node.y};assert(third.interact(),`${route}: deliberate nearby interaction works`);
    assert.equal(third.interact(),false,`${route}: the same node cannot be resolved twice`);
    assert.equal(third.profileStability,plan.profileMaxStability*(1-i/4),'existing disruption stability calculation is preserved');
  }
  assert.equal(third.step(.05),false);assert(third.storm);
  advance(third,PACING.storm+.05);assert(third.step(.05),`${route}: final field completes after the storm`);
  assert.equal(JSON.stringify(plan),original,`${route}: field never mutates the canonical semantic plan`);

  for(const round of [1,2,3]){
    const source=new NullBossField(round,plan);advance(source,13);
    if(round===3){source.player={x:source.node.x,y:source.node.y};source.interact();}
    const checkpoint=source.checkpoint();
    assert.deepEqual(Object.keys(checkpoint).sort(),['resolvedNodes','stormTime','time'],'checkpoint schema is preserved');
    const restored=new NullBossField(round,{...plan,profileStability:source.profileStability},JSON.parse(JSON.stringify(checkpoint)));
    assert.deepEqual(restored.checkpoint(),checkpoint);assert.equal(restored.profileStability,source.profileStability);
    assert.deepEqual(restored.player,{x:320,y:260});assert.equal(restored.objects.length,0);assert.equal(restored.network.length,0);
    assert.equal(restored.graceUntil,restored.clock+2,`${route}: restored field keeps the existing input grace period`);
    restored.move(1,-1,.05);assert(restored.player.x>320&&restored.player.y<260,'movement remains active after restore');
  }
}
console.log('CH2 BOSS PHASE PRESENTATION: PASS — sparse fragments, canonical link hazards, deliberate nodes, pacing and safe checkpoints (low/high disclosure)');
