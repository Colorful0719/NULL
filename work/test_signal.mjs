import assert from 'node:assert/strict';
import {teamStart,begin,move,exposed,sent,waves} from '../js/ch4/Signal.js';
import {panel} from '../js/ch4/Panel.js';
let total=0;
for(const start of [begin,teamStart])for(const mode of [0,1,2])for(const to of [0,1,2])for(let mask=0;mask<8;mask++)for(let ask=0;ask<4;ask++){
 const c=start();
 function run(a){assert(move(c,a),a);if(c.stage!=='hall')assert(!panel(c).includes('undefined'))}
 assert(!move(c,'boss'));run('go');run('rin');
 if(ask&1)run('rin');if(ask&2)run('mio');
 for(let i=0;i<3;i++)if(Boolean(mask&(1<<i))!==(i===0))run('msg'+i);
 run('mode'+mode);run('to'+to);run('preview');
 if(!mask&&to&&mode!==1){assert.equal(c.stage,'compose');continue}
 assert.equal(c.stage,'preview');run('send');
 if(to===1)assert(!panel(c).includes('班群看得到集合通知'));
 if(to===2&&mask===1&&mode!==1)assert(panel(c).includes('班群看得到集合通知'));
 assert.equal(exposed(c),Boolean(to&&(mode===1||mask&4||to===2&&mask&2)));
 if(to===1&&mode!==1&&mask===2){assert(panel(c).includes('陪她練'));assert(!c.copied)}
 if(to===1&&(mode===1||mask&4))assert(panel(c).includes('沒有要告訴他原因'));
 if(to===2&&mode!==1&&mask===2)assert(panel(c).includes('怎麼全班都知道'));
 if(to===2&&(mode===1||mask&4))assert(panel(c).includes('換人嗎'));
 if(!to)assert(panel(c).includes('另外寫'));
 if(c.copied){assert(to&&sent(c).length);run('withdraw');assert(!c.removed);run('remove')}
 run('boss');assert.equal(c.stage,'switch');assert(!move(c,'reflect'));
if(c.team)run('announce');
for(const v of c.team?[1,2,0,1]:[2,1,2,1,0,1]){
 if(c.tasks===2){run('keep');run('returnHall')}
 if(c.stage==='walk'){assert.equal(c.round,2);run('track');assert(!panel(c).includes('班群'))}
 for(const step of ['down','right','right','right','right','up','right','up','right','right',...(v===0?['up']:v===2?['down','down','down']:['down']),'right','pass'])run(step);
}
 assert.equal(c.stage,'quiet');assert(move(c,'reflect'));total++;
}
const legacy={...begin(),stage:'switch',routes:[0,2],fixed:[false,true]};
assert(move(legacy,'right'));assert.equal(legacy.runner.x,1);
console.log('PASS',total,'message paths');
