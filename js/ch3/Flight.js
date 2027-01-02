export const routes=[
 {start:20,pickup:22,goal:4,rocks:[7,12,17,23]},
 {start:0,pickup:5,goal:24,rocks:[3,6,10,14,19,21]},
 {start:22,pickup:11,goal:4,rocks:[2,5,9,13,16,23]}
];
export const directions={up:-5,right:1,down:5,left:-1};
export const labels={up:'上',right:'右',down:'下',left:'左'};
export function slide(route,pos,dir){
 const delta=directions[dir];
 if(!delta)return pos;
 while(true){
   const next=pos+delta;
   if(next<0||next>=25||route.rocks.includes(next)||
    (Math.abs(delta)===1&&Math.floor(pos/5)!==Math.floor(next/5)))return pos;
   pos=next;
 }
}
export function path(route,pos,target=route.goal){
 const q=[[pos,[]]],seen=new Set();
 for(const [p,moves] of q){
  if(p===target)return moves;
  if(p===route.goal)continue;
  if(seen.has(p))continue;
  seen.add(p);
  for(const d of Object.keys(directions))q.push([slide(route,p,d),[...moves,d]]);
 }
 return null;
}
export function newFlight(audit=true){
 return {audit,stage:'intro',round:0,pos:routes[0].start,steps:0,rescues:[],retries:0,legs:[],answers:[],chain:[],feedback:'',review:[],errors:0};
}
export const categories=['主動提供','功能權限','活動紀錄'];
export function cards(c){
 return [
  [c.gold?'你送出的飛行代號「小彗星」':'例子：MIO 主動送出的代號「月兔」',0,'由玩家選擇並送出的代號，和飛行表現無關。'],
  ['這次配送用了 '+c.steps+' 步',2,'你沒有填步數，遊戲在操作時累計。'],
  ['允許遊戲讀取位置'+(c.gps?'（已同意）':'（這次已拒絕）'),1,'這是允許使用某種功能。讀到的位置才是資料。'],
  [c.rescues?.length?'救援 '+c.rescues.length+' 艘小艇':'重飛 '+c.retries+' 次',2,'航行簿會計算重飛和救援次數，不用你填。'],
  ['允許遊戲發送通知'+(c.notify?'（已同意）':'（這次已拒絕）'),1,'這是決定遊戲能不能提醒你。']
 ];
}
export const flow=[
 ['蒐集','飛船移動時，遊戲數了步數。'],
 ['儲存','星港把步數寫進本局的航行簿。'],
 ['使用','星港用步數算出航行效率。'],
 ['傳遞','星港把步數送到另一個服務「聯賽站」。']
];
export const controls={gps:'定位權限',notify:'通知權限',book:'星港的航行簿',league:'聯賽站的成績',alias:'飛行代號'};
export function apply(c,a){
 const stage=c.stage;
 if(typeof a!=='string')return false;
 c.feedback='';
 const next=s=>{c.stage=s};
 switch(stage){
 case 'reward':
  if(!['gold','skip'].includes(a))return false;
  c.gold=a==='gold';next('gps');break;
 case 'gps':
  if(!['allow','manual'].includes(a))return false;
  c.gps=a==='allow';next(c.gps?(c.audit?'fly':'notify'):'port');if(c.gps)c.port='月灣';break;
 case 'port':
  if(!['月灣','星礁'].includes(a))return false;
  c.port=a;next(c.audit?'fly':'notify');break;
 case 'notify':
  if(!['allow','deny'].includes(a))return false;
  c.notify=a==='allow';next('fly');break;
 case 'fly':{
  const route=routes[c.round];
  c.rescues??=[];
  c.from=null;
  if(a==='reset'){c.retries++;c.pos=route.start;c.feedback='回到出發點。先前的步數仍會記在航行簿。';break}
  if(a==='rescue'){
   if(c.rescues.includes(c.round)){c.feedback='本趟小艇已接回，現在可以送貨。';break}
   const moves=path(route,c.pos,route.pickup);
   c.feedback=moves?.length?'救援艇 往「'+labels[moves[0]]+'」飛，先別碰到 ★。':'從這裡無法先到小艇，請重飛本趟。';break;
  }
  if(a==='hint'){
   const moves=path(route,c.pos);
   c.feedback=moves?.length?'送貨信標 試試往「'+labels[moves[0]]+'」飛。':'這裡到不了終點，請按重飛。';break
  }
  if(!Object.hasOwn(directions,a))return false;
  const p=slide(route,c.pos,a);
  if(p===c.pos){c.feedback='這個方向被擋住了。';break}
  c.from=c.pos;c.pos=p;c.steps++;
  if(p===route.pickup&&!c.rescues.includes(c.round)){
    c.rescues.push(c.round);
    c.feedback=c.rescues.length===3?'三艘小艇都得救了！解鎖極光船。現在把最後一件包裹送到 ★。':'小艇已接回。救援 '+c.rescues.length+'／3，繼續送往 ★。';
  }
  if(p===route.goal){
    c.legs.push(c.steps-c.legs.reduce((x,y)=>x+y,0));
    if(c.round===routes.length-1)next('result');
    else {c.from=null;c.pos=routes[++c.round].start;if(c.audit&&c.round===1)next('notify');c.feedback=c.stage==='notify'?'第一趟送達了！通知只會影響提醒，不影響救援。':'送達！下一趟，讓飛船停在金色信標上。'}
  }break;
 }
 case 'result':
  if(!['share','keep'].includes(a))return false;
  c.shared=a==='share';next('receipt');break;
 case 'receipt':
  if(a!=='back')return false;next('find');break;
 case 'archive':{
  const room=c.room,d={up:[0,-1],down:[0,1],left:[-1,0],right:[1,0]}[a];
  if(!d)return false;
  const x=room.x+d[0],y=room.y+d[1];
  if(x<0||x>6||y<0||y>3||y===0&&x!==3||y===3&&x!==3){c.feedback='資料櫃擋住了路。沿著地板移動。';break}
  Object.assign(room,{x,y});
  const i=y===1?[0,3,6].indexOf(x):-1;
  if(i>=0&&!room.found.includes(i)){
   room.found.push(i);c.feedback='找到線索 · ' +cards(c)[i][0];
  }
  if(y===0){
   if(room.found.length===3){next('files');c.feedback='管理員：把你找到的三份資料依來源歸檔，就能查看它們存在哪裡。'}
   else c.feedback='管理員：還少 '+(3-room.found.length)+' 份紀錄。看看左右兩側的工作台。';
  }
  break;
 }
 case 'files':{
  if(!/^file[0-2]-[0-2]$/.test(a))return false;
  const i=Number(a[4]),k=Number(a[6]);
  if(c.answers.includes(i))return false;
  const card=cards(c)[i];
  if(k!==card[1]){c.errors++;c.feedback=card[2];break}
  c.answers.push(i);c.feedback=categories[k]+' · '+card[2];
  if(c.answers.length===3){
   c.active={gps:false,notify:c.notify,book:true,league:c.shared,alias:c.gold};
   c.page='port';c.review=['port'];next('desk');
  }break;
 }
 case 'desk':{
  if(c.page==='port'&&a==='limit'){
   c.active.alias=false;c.active.notify=false;
   c.feedback='已關閉提醒並移除代號，獎勵不變。航行簿和聯賽副本需另行處理。';break
  }
  if(['port','league'].includes(a)){
   c.page=a;if(!c.review.includes(a))c.review.push(a);break;
  }
  if(a==='finish'){
   if(!c.review.includes('league')){c.feedback='還要查聯賽站，確認它是否收到副本。';break}
   c.broken=0;c.cuts=[];next('proof');break;
  }
  const k=a.slice(4);
  if(!a.startsWith('off-')||!(c.page==='port'?['book','alias','notify']:['league']).includes(k)||!c.active[k])return false;
  c.active[k]=false;
  c.feedback=({book:c.shared?'星港已刪除這份航行簿，聯賽站的狀態不會跟著變。':'星港已刪除這份航行簿。',league:'聯賽站已撤下成績，別人先前的截圖可能還在。',alias:'代號已移除，已取得的船仍可使用。',notify:'通知已關閉，資料不會跟著刪除。'})[k];break;
 }
 case 'proof':{
  if(!/^link[0-2]-[0-2]$/.test(a))return false;
  const i=Number(a[4]),k=Number(a[6]);
  if(c.cuts.includes(k)||c.cuts.some(j=>relays(c)[j].answer===i))return false;
  const link=relays(c)[k];
  c.lastCut=null;if(i!==link.answer){c.errors++;c.feedback=link.hint;break}
  c.lastCut=k;c.cuts.push(k);c.broken=c.cuts.length;c.feedback=link.result;
  if(c.broken===3)next('clear');break;
 }
 case 'sort':{
  const card=cards(c)[c.answers.length];
  if(!['0','1','2'].includes(a))return false;
  if(Number(a)!==card[1]){c.errors++;c.feedback=card[2];break}
  c.answers.push(Number(a));c.feedback='上一張：'+card[0]+' → '+categories[card[1]]+'。';
  if(c.answers.length===cards(c).length)next('summary');
  break;
 }
 case 'summary':
  if(a!=='next')return false;next('flow');break;
 case 'flow':{
  if(!['0','1','2','3'].includes(a)||c.chain.includes(Number(a)))return false;
  if(Number(a)!==c.chain.length){
    c.errors++;c.feedback=['先找出數字是怎麼來的。','斷線後還能看見步數，代表它先被寫到哪裡？','哪一步把數字變成了新的結果？','最後，哪一步讓另一個服務拿到步數？'][c.chain.length];break;
  }
  c.chain.push(Number(a));
  if(c.chain.length===4){
   c.active={gps:false,notify:c.notify,book:true,league:c.shared,alias:c.gold};
   next('control');
  }break;
 }
 case 'control':{
  if(a==='finish'){
   if(c.review.length!==Object.keys(controls).length)return false;
   c.broken=0;next('relay');break;
  }
  const key=Object.keys(controls)[c.review.length];
  if(!key||!(c.active[key]?['remove','keep']:['ok']).includes(a))return false;
  const remove=a==='remove';if(remove)c.active[key]=false;
  c.review.push(key);
  c.feedback=({gps:c.gps?'本次定位已到期。自動選出的港口仍記在航行簿裡。':'你沒有開定位，航行簿還是記下你手選的港口。',notify:'通知設定只改變提醒，不會擦掉步數。',book:c.shared?'聯賽站有自己的成績表，還要另外處理。':'這一局沒有把步數交給聯賽站。',league:c.shared?(remove?'聯賽站已回覆：成績撤下。其他人先前的截圖不會跟著消失。':'聯賽站仍保留成績。'):'你沒有傳遞步數給聯賽站。',alias:'代號和航行紀錄是分開管理的。'})[key];
  break;
 }
 case 'relay':{
  const link=relays(c)[c.broken];
  if(!['0','1','2'].includes(a))return false;
  if(Number(a)!==link.answer){c.feedback=link.hint;c.errors++;break}
  c.broken++;c.feedback='第 '+c.broken+' 條已拆解。'+link.result;
  if(c.broken===3)next('clear');
  break;
 }
 case 'clear':
  if(a!=='leave')return false;
  next('end');break;
 default:return false;
 }
 return true;
}


// RELAY assembles three false links from the current run.
export function relays(c){
 return [
 {title:'誰寫下這個數字？',claim:'「你飛了 '+c.steps+' 步。這份資料一定是你在報名時填的。」',
 options:[c.gold?'刪掉飛行代號':'出示空白的代號欄','出示逐趟紀錄：'+c.legs.join(' + ')+' 步','關閉通知'],
 hint:'想想每次飛船停下來時，哪一個數字會自己變動？',answer:1,
 result:'航行簿的步數來自操作。玩家不必填表，遊戲也能記下活動。'},
 {title:'必要的通行證？',claim:c.gps?'「你用定位找到了港口，所以不開定位就不能飛。」':'「你沒開定位，不可能從'+c.port+'港出發。」',
 options:[c.gps?'示範改用手選港口':'出示手動選擇「'+c.port+'港」的紀錄','開啟通知來導航','用代號替代位置'],
 hint:'找港口和駕駛飛船是兩件事。看看出發頁還有哪一種選法。',answer:0,
 result:'手選港口也能飛。定位在這款遊戲裡只是為了自動選港。'},
 {title:'消失的副本？',claim:(c.shared?'回看送出成績的那一刻。':'借看 MIO 參賽的情境。')+'「只要刪掉星港航行簿，聯賽站的成績也會消失。」',
 options:['再刪一次航行簿','撤回定位權限','向聯賽站查詢及申請撤下'],
 hint:'步數送出後，哪個服務手上也有一份？',answer:2,
 result:c.shared?(c.active.league?'你選擇讓聯賽站保留成績。星港不能代替它刪除。':'你另外向聯賽站要求撤下，並收到了確認。'):'MIO 得另外向聯賽站申請。你沒有參賽，這一局只要管理星港的紀錄。'}
 ];
}

export function outcome(c){
 const notice=!c.notify?'你從未開啟通知。':c.active.notify?'你仍允許送達通知。':'你曾允許通知，後來已關閉。';
 const port=c.active.book?'星港仍保留航行簿。':'星港已刪除航行簿。';
 const league=!c.shared?'你沒參賽，聯賽站沒有收到成績。':c.active.league?'聯賽站仍保留成績。':'聯賽站已依你的要求撤下成績。';
 return {notice,port,league};
}
