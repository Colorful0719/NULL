import assert from 'node:assert/strict';
import fs from 'node:fs';
import {panel} from '../js/ch4/Panel.js';
import {begin,move} from '../js/ch4/Signal.js';
import {CameraController} from '../js/controllers/CameraController.js';
const c={...begin(),stage:'preview',asked:['rin','mio'],mode:1};
const html=panel(c);
assert.match(html,/role="alert"[^>]*>[^<]*超出同意範圍/);
assert(html.indexOf('role="alert"')<html.indexOf('data-ping="send"'));
Object.assign(c,{stage:'switch',round:1,runner:{x:7,y:0,leg:2}});
move(c,'up');assert(c.notice);
move(c,'right');assert.equal(c.notice,'');
assert.match(panel(c),/data-ping="pass"[^>]*>保留</);
move(c,'down');assert.match(panel(c),/data-ping="pass"[^>]*>傳送</);
for(const scene of JSON.parse(fs.readFileSync('data/scenes.json')).scenes.filter(s=>/^ch[234]_/.test(s.id)&&s.type==='map')){
 for(const [vw,vh] of [[360,480],[1280,640],[2048,1600]]){
  const width=scene.grid.width*48,height=scene.grid.height*48;
  let prev=0;
  for(let i=0;i<=100;i++){
   const a=CameraController.calculate({viewportWidth:vw,viewportHeight:vh,worldWidth:width,worldHeight:height,targetX:width*i/100,targetY:height*i/100});
   assert(a.x>=prev&&a.x<=a.maxX&&a.y>=0&&a.y<=a.maxY);
   if(i===100)assert.deepEqual([a.x,a.y],[a.maxX,a.maxY]);
   if(width<=vw)assert.equal(a.x,0);
   prev=a.x;
  }
 }
}
console.log('PASS preview warning, retain action, collision reset, camera limits');
