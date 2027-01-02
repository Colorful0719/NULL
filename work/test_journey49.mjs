import assert from 'node:assert/strict'
import fs from 'node:fs'
import {move,teamStart} from '../js/ch4/Signal.js'
import {panel} from '../js/ch4/Panel.js'
const scenes=JSON.parse(fs.readFileSync('data/scenes.json')).scenes
const home=scenes.find(m=>m.id==='home_map'),door=scenes.find(m=>m.id==='album_room').triggers.find(t=>t.id==='album_room_to_gallery').destinationWhen
assert(home.entities[0].interaction.frontPositions.some(p=>p.x===door.targetPosition.x&&p.y===door.targetPosition.y&&door.targetDirection===p.facing))
for(const repair of [false,true]){
 const c={...teamStart(),stage:'quiet',round:3,team:{},legacy49:{asked:repair,location:repair,league:repair},asked:[]}
 assert(move(c,'final'))
 assert(move(c,'revoke'))
 assert.equal(c.guard,2)
 assert(move(c,'resetBoss'))
 assert.equal(c.guard,3)
 assert(move(c,'exitBoss'))
 assert.equal(c.stage,'quiet')
 assert(move(c,'final'))
 for(const a of repair?['contain','revoke','cover']:['cover','contain','revoke'])assert(move(c,a))
 assert.equal(c.stage,'quiet');assert(c.secured)
 assert(move(c,'reflect'))
}

const side={...teamStart(),stage:'switch',runner:{x:3,y:0,leg:0},tasks:1,walking:false}
for(const a of ['exitSim','hallPause','kai','back','rin','resumeSim'])assert(move(side,a),a)
assert.equal(side.runner.x,3)
for(const a of ['exitSim','restartSim'])assert(move(side,a))
assert.equal(side.tasks,0)
const finale={...teamStart(),legacy49:{shared:true},stage:'quiet',team:{train:true,mark:true,pace:true}}
for(const a of ['final','train','contain','mark','pace'])assert(move(finale,a),a)
assert.equal(finale.guard,3);assert(finale.secured)
const old={stage:'quiet',round:3}
assert(move(old,'reflect'))
