import assert from 'node:assert/strict';
import fs from 'node:fs';
import { MapView } from '../js/views/MapView.js';

const {scenes}=JSON.parse(fs.readFileSync('data/scenes.json','utf8'));
const campus=scenes.find(s=>s.id==='ch3_school');
const base=campus.mapArt.baseImage;
function imageLayer(){
  let src=null;
  return {
    writes:[],
    getAttribute(name){assert.equal(name,'src');return src},
    removeAttribute(name){assert.equal(name,'src');src=null},
    set src(value){this.writes.push(value);src=value},
  };
}
const view=Object.create(MapView.prototype);
const node={dataset:{},classList:{remove(){},toggle(){}},style:{setProperty(){}},setAttribute(){},replaceChildren(){}};
Object.assign(view,{screen:node,grid:node,player:node,title:{},description:{},exits:node,
  groundLayer:imageLayer(),objectLayer:imageLayer(),renderDebug(){},showMessage(){}});
const render=mapArt=>view.render({...campus,mapArt,connections:[]},campus.spawn);
function expectLayer(layer,url){
  assert.equal(layer.hidden,url===null);
  assert.equal(layer.getAttribute('src'),url);
}
render(campus.mapArt);
expectLayer(view.objectLayer,null);
expectLayer(view.groundLayer,base);
const overlay='assets/ch34/10-0.webp';
const layered={...campus.mapArt,objectImage:overlay};
render(layered);
render(layered);
expectLayer(view.objectLayer,overlay);
render(campus.mapArt);
expectLayer(view.objectLayer,null);
render({baseImage:' ',objectImage:''});
expectLayer(view.groundLayer,null);
expectLayer(view.objectLayer,null);
render(null);
render(layered);
expectLayer(view.groundLayer,base);
expectLayer(view.objectLayer,overlay);
assert.deepEqual(view.objectLayer.writes,[overlay,overlay]);
assert.deepEqual(view.groundLayer.writes,[base,base]);
console.log('PASS map image lifecycle');
