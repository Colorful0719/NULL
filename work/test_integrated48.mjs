import assert from 'node:assert/strict'
import fs from 'node:fs'
import {BattleManager} from '../js/managers/BattleManager.js'
import {GameState} from '../js/core/GameState.js'
import {GuidanceManager} from '../js/managers/GuidanceManager.js'
import {teamStart,move,hurdle} from '../js/ch4/Signal.js'
import {panel} from '../js/ch4/Panel.js'
const view=new Proxy({},{get:()=>()=>{}})
for(const phase of ['phase_1_memory','phase_2_exposure','phase_3_profile'])for(const evidence of [[],[0,2]])for(const right of [false,true]){
 const s=new GameState()
 s.set('flags.allMemoriesComplete',true);s.set('puzzleProgress.rin_photo_inspection.evidence',evidence)
 const b=new BattleManager({gameState:s,view,saveManager:view,enemies:[],bosses:JSON.parse(fs.readFileSync('data/bosses.json')).bosses})
 b.startBoss('album',{phaseLimit:phase});b.act('OBSERVE')
 const plan=b.strategy(),round=b.battle.round
 assert(plan.counterId&&plan.counter)
 b.act(right?plan.counterId:'MASK_DECOY')
 assert.equal(b.battle.round>round,right,phase)
}
const g=Object.create(GuidanceManager.prototype);g.gameState=new GameState()
assert.match(g.currentMain('neighborhood').objective,/北側/)
for(const train of [true,false])for(let leg=0;leg<3;leg++){
 const c={...teamStart(),stage:'switch',round:2,team:{train},runner:{leg,x:0,y:2}}
 assert.equal(hurdle(c,6,2),!train)
 for(let y=0;y<5;y++)for(let x=0;x<9;x++){
 const solid=hurdle(c,x,y)
 assert.equal(panel(c).includes('data-barrier="'+x+'-'+y+'"'),solid)
 if(x>0)for(const a of ['right','dash']){
 const d=structuredClone(c);Object.assign(d.runner,{x:x-1,y});move(d,a)
 assert.equal(d.runner.x===x-1,solid)
 }}
}
