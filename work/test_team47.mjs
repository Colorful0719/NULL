import assert from 'node:assert/strict'
import {teamStart,move,hurdle} from '../js/ch4/Signal.js'
import {panel} from '../js/ch4/Panel.js'
for(const risk of [false,true]){
 let c=teamStart()
 const run=(...steps)=>steps.forEach(a=>assert(move(c,a),a))
 run('go','rin','mio','rin',risk?'mode1':'mode0','preview','send')
 if(risk)run('withdraw','remove','contact','talk')
 run('boss','announce','right','exitSim')
 c=structuredClone(c);run('resumeSim')
 assert.equal(c.runner.x,1)
 run('steady',...'sdddwdwddsd'.split('').map(k=>({s:'down',d:'right',w:'up'})[k]),'pass','keep')
 assert.match(panel(c),/模擬完成，回到走廊/)
 run('returnHall','kai','train','back','board','back','mio','mark','back','rin','pace','back','track')
 assert(c.team.pace&&c.team.mark&&c.team.train)
 assert(!hurdle(c,6,2))
 run('dash','right');assert.equal(c.runner.x,2);assert.equal(c.faults,1);run('up','right','down')
 assert.equal(c.faults,2)
 assert.equal(c.runner.y,1)
}
