import {ArtGate} from '../core/ArtGate.js';
import {routes,slide,labels,cards,flow,controls,categories,relays} from '../ch3/Flight.js';

const btn=(id,label,style='')=>'<button type="button" class="'+style+'" data-flight="'+id+'">'+label+'</button>';
const tag=t=>'<span class="flight-tag">'+t+'</span>';
const art=(i,group=3)=>'<img class="star-piece" draggable="false" alt="" src="assets/ch34/'+group+'-'+i+'.webp">';
const icon=i=>art(i,6);
function relayArt(cuts,lastCut=null){
 if(typeof cuts==='number')cuts=[0,1,2].slice(0,cuts);
 const links=[[150,17],[47,143],[254,144]].map(([x,y],i)=>
  '<path class="'+(i===lastCut?'broken44':'live44')+'" d="M150 87L'+x+' '+y+'" stroke="'+(i===lastCut?'#fff3a1':cuts.includes(i)?'transparent':'#7ffff9')+'" stroke-width="4" stroke-dasharray="6 4"/>').join('');
 return '<div class="core-art" role="img" aria-label="剩餘 '+(3-cuts.length)+' 條連線"><svg viewBox="0 0 300 200">'+links+'</svg></div>';
}
function grid(c){
 const r=routes[c.round];
 const stops=c.kaiGuide?Object.keys(labels).map(dir=>slide(r,c.pos,dir)):[];
 const pending=!c.rescues?.includes(c.round);
 const cell=p=>'第 '+(Math.floor(p/5)+1)+' 列，第 '+(p%5+1)+' 欄';
 const info='五乘五星圖。飛船'+cell(c.pos)+'。終點'+cell(r.goal)+(pending?'。小艇'+cell(r.pickup):'。已救援')+'。岩石：'+r.rocks.map(cell).join('、');
 const offset=c.from==null?'':' style="--dx:'+((c.from%5-c.pos%5)*100)+'%;--dy:'+((Math.floor(c.from/5)-Math.floor(c.pos/5))*100)+'%"';
 return '<div class="flight-grid" role="img" aria-label="'+info+'">'+Array.from({length:25},(_,i)=>{
 const kind=i===c.pos?'ship':i===r.goal?'goal':r.rocks.includes(i)?'rock':i===r.pickup&&pending?'beacon':'space';
 return '<span class="f-'+kind+(stops.includes(i)&&i!==c.pos?' kai-stop':'')+'"'+(kind==='ship'?offset:'')+'>'+(kind==='ship'?art(c.rescues?.length===3?2:c.gold?1:0)+art(11):kind==='goal'?art(8):kind==='beacon'?art(3):kind==='rock'?art(4+r.rocks.indexOf(i)%4):i===r.pickup?art(10):'')+'</span>';
 }).join('')+'</div>';
}
export function flightPanel(c){
 const ship=art(c.rescues?.length===3?2:c.gold?1:0);
 const steps=c.steps+' 步';
 const primary='flight-primary';
 let title,body='',actions='',visual='';
 const row=(key,value)=>'<div class="flight-row"><span>'+key+'</span><b>'+value+'</b></div>';
 const choice=(yes,no)=>btn('allow',yes,primary)+btn('deny',no);
 switch(c.stage){
 case 'archive':{
  const {x,y,found}=c.room;
  title='星港資料室';
  const stamp=(col,row,content)=>'<span style="left:'+(32+col*6)+'%;top:'+([37,49,58,69][row])+'%">'+content+'</span>';
  visual='<div class="archive-map">'+stamp(3,0,'<b>管理員</b>')+
   [0,3,6].map((col,i)=>found.includes(i)?'':stamp(col,1,icon([0,3,1][i]))).join('')+
   stamp(x,y,'<i class="room-player" aria-label="玩家"></i>')+'</div>';
  body=tag('已找到 '+found.length+'／3')+'<p>移動到發亮的紀錄上，再走到上方找管理員。</p>'+found.map(i=>row(['名冊','航行簿','權限'][i],cards(c)[i][0])).join('');
  actions='<div class="flight-pad">'+['left','up','down','right'].map((k,i)=>btn(k,['←','↑','↓','→'][i]+labels[k])).join('')+'</div>';break;
 }
 case 'reward':
 title='出發前，想換艘船嗎？';
 body='MIO 拿出手機：「來幫我送三趟貨吧！」<br>送出預設代號「小彗星」，星港會把它存進玩家名冊，送你一艘金色飛船。兩種船速度相同。也可以不填，靠救援解鎖極光船。';
 actions=btn('gold','送出「小彗星」・領金船',primary)+btn('skip','不提供・用藍船');
 visual='<div class="flight-pair">'+art(0)+art(1)+'</div>';break;
 case 'gps':
 visual=icon(1);title='要自動選港口嗎？';
 body='星港可以讀取一次模擬位置，找出最近的港口。手動選也能配送，不影響獎勵。';
 actions=btn('allow','允許這次定位',primary)+btn('manual','不允許・自己選');break;
 case 'port':
 title='選一座出發港';body='選擇要停靠的港口，不需要提供你的位置。';actions=btn('月灣','月灣')+btn('星礁','星礁');break;
 case 'notify':
 visual=icon(2);title=c.round===1?'全部送達時要收到提醒嗎？':'送達時要提醒嗎？';body='已'+(c.gps?'依模擬位置自動選擇':'手動選擇')+c.port+'港。允許通知後，完成配送會有一則站內提醒。關閉通知也能看紀錄。';
 actions=choice('允許通知','不用提醒');break;
 case 'fly':
 title=['01　月台出發','02　穿過星礁','03　最後的信標'][c.round];visual=grid(c);
 body=tag(c.port+'港')+tag(steps)+tag('救援 '+(c.rescues?.length||0)+'／3')+'<p>方向鍵、WASD 或點按。滑到障礙前才停。停在金色信標送達，自動進下一趟。</p><p class="flight-extra">'+(c.rescues?.includes(c.round)?'本趟小艇已救援 ✓':'選做：先停在白色救援艇所在格救援。救滿三艘換極光船。')+'</p>';
 if(c.kaiGuide)body+=tag('KAI · 青框標出下一步能停的位置');
 actions='<div class="flight-pad">'+Object.keys(labels).map(k=>btn(k,({up:'↑',left:'←',right:'→',down:'↓'})[k]+labels[k])).join('')+'</div>'+btn('reset','本趟重飛')+btn('hint','送貨提示')+btn('rescue','救援提示');break;
 case 'result':
 title='三趟全數送達！';
 if(c.rescues?.length===3)visual='<div class="flight-orbit">'+ship+'</div>';
 body=art(9)+(c.notify?tag('新通知 · 包裹已送達'):'')+row('星港航行簿',steps+(c.steps===9?' · 最短配送':' · 三趟送達'))+row('救援 '+(c.rescues?.length||0)+'／3',c.rescues?.length===3?'全員獲救 · 極光船已解鎖':'選做 · 不影響配送')+row('各趟步數',c.legs.join(' ／ '))+row('重飛次數',c.retries)+'<p>要參加聯賽嗎？另一個服務「聯賽站」會收到本局步數，用隨機編號登上成績表。兩邊各存一份。</p>';
 actions=btn('share','送出步數・參加聯賽',primary)+btn('keep','只留在星港');break;
 case 'receipt':
 title=c.shared?'聯賽站已收到步數':'步數只留在星港';
 body=row('星港名冊',c.gold?'小彗星':'未填代號')+row('星港航行簿',c.port+'港 · '+steps)+row('聯賽站',c.shared?'已收到 '+steps:'沒收到')+'<p>RIN 想知道，明明沒填步數，怎麼會有這本航行簿？</p>';
 actions=btn('back','回走廊找 RIN',primary);break;
 case 'files':
 case 'proof':{
  const proof=c.stage==='proof';
  const done=proof?c.cuts:c.answers;
  title=proof?'RELAY · 用證據拆線':'星港資料室 · 線索歸檔';
  const evidence=proof?[
   c.gps?'選港頁｜定位已到期，另有手動選港鍵':'出發單｜手選'+c.port+'港，定位未開啟',
   '本機逐趟紀錄｜'+c.legs.join(' ＋ ')+' ＝ '+steps,
   c.shared?'聯賽回條｜'+(c.active.league?'本站另存 '+steps:'本站已另行撤下成績'):'MIO 的示範回條｜聯賽站另存成績，須向本站申請撤下'
  ]:cards(c).slice(0,3).map(x=>x[0]);
  const targets=proof?relays(c).map(x=>x.claim):categories;
  const taken=i=>proof?done.some(k=>relays(c)[k].answer===i):done.includes(i);
  const chips=evidence.map((label,i)=>taken(i)?'':'<button type="button" draggable="true" data-chip="'+i+'" aria-pressed="false">'+icon((proof?[1,3,5]:[0,4,1])[i])+label+'</button>').join('');
  visual='<div class="case-stack">'+(proof?'<b>RELAY　連線 '+(3-done.length)+' / 3</b><meter min="0" max="3" value="'+(3-done.length)+'"></meter>'+relayArt(done,c.lastCut):'<b>待查資料</b>')+chips+'</div>';
  body=tag('已完成 '+done.length+'／3')+(proof?'<details class="route-data48"><summary>查看我的步數流向</summary><p>飛船操作 → 星港航行簿（'+(c.active.book?'保留':'已刪除')+'）</p><p>'+(c.shared?'曾傳到聯賽站 → '+(c.active.league?'仍有副本':'已另行撤下'):'未參賽 → 聯賽站未收到')+'</p><p>模擬操作不會清除本機學習紀錄。</p></details>':'')+'<p>拖曳'+(proof?'證據到錯誤說法':'卡片到資料夾')+'，或先點卡片再點目標。可自由選順序。</p>';
  actions=targets.map((label,i)=>proof&&done.includes(i)?'':'<button type="button" class="case-target" data-bin="'+i+'">'+(proof?icon(11):icon(6+i))+label+'</button>').join('');
  break;
 }
 case 'desk':{
  const port=c.page==='port';
  title='資料管理員 · '+(port?'星港':'聯賽站');
  const tab=(id,name)=>btn(id,icon(id==='port'?3:5)+name,c.page===id?primary:'');
  const remove=(id,label)=>c.active[id]?btn('off-'+id,icon(id==='league'?10:9)+label):'';
  visual='<div class="case-stack"><b>資料去向　'+c.review.length+'／2</b>'+tab('port','01　星港航行簿')+tab('league','02　聯賽站')+'<p>蒐集 · 移動時數步數<br>儲存 · 寫入航行簿<br>使用 · 比對是否最短送達<br>傳遞 · '+(c.shared?'已送聯賽站':'未參賽，沒有送出')+'</p></div>';
  if(port){
    body=row('航行簿',c.active.book?c.port+'港 · '+c.legs.join(' + ')+' 步':'已刪除')+row('代號',c.active.alias?'小彗星':c.gold?'已移除':'未提供')+row('定位',c.gps?'一次定位已到期':'從未允許')+row('通知',c.active.notify?'允許中':c.notify?'已撤回':'從未允許');
    actions=(c.active.notify&&c.active.alias?btn('limit','只留配送紀錄 · 關閉通知及移除代號'):'')+remove('notify','關閉通知')+remove('alias','移除代號')+remove('book','刪除航行簿');
  }else{
    body=row('本站成績',c.active.league?steps:c.shared?'已撤下':'未收到')+'<p>'+(c.shared?'聯賽站獨立保存成績。撤下不會清掉別人已存的截圖。':'這局只在星港處理步數。MIO 參賽後，聯賽站另存成績，得另外申請撤下。')+'</p>';
    actions=remove('league','請聯賽站撤下成績');
  }
  body+='<p class="case-note">只刪除情境內的資料。本機仍保留步數與學習進度供查案和反思，主選單「設定與存檔」可清除進度與備份。</p>';
  actions+=c.review.length===2?btn('finish','保留目前設定 · 迎戰 RELAY',primary):btn('league','查另一份紀錄 →',primary);
  break;
 }
 case 'sort':
 title='這一筆從哪裡來？';
 body=tag('分類 '+(c.answers.length+1)+'／5')+'<h3>'+cards(c)[c.answers.length][0]+'</h3>';
 actions=categories.map((x,i)=>btn(i,x)).join('');break;
 case 'summary':
 title='五張資料卡歸位';
 body=cards(c).map(([label,k])=>row(label,categories[k])).join('');
 actions=btn('next','追蹤步數的去向',primary);break;
 case 'flow':
 title='重建聯賽的資料流程';
 body=(c.shared?'追蹤你送出的 '+steps+'。':'你沒有參賽。現在借看 MIO 的參賽流程，你的步數仍留在星港。')+'<p>依序選出從飛行到登上聯賽的四個步驟。</p>'+c.chain.map(i=>tag(flow[i][0]+' ✓')).join('');
 actions=[2,0,3,1].filter(i=>!c.chain.includes(i)).map(i=>btn(i,flow[i][1],'flight-wide')).join('');break;
 case 'control':{
 const key=Object.keys(controls)[c.review.length];
 title=key?'檢查你的設定':'這趟航行留下了什麼？';
 body=(!c.shared&&c.review.length===0?'MIO 的示範結束了。現在看你自己的紀錄。':'')+'<p class="flight-chain">蒐集 → 儲存 → 使用 → '+(c.shared?'傳遞':'未傳遞給聯賽站')+'</p>';
 if(key){
 const access=['gps','notify'].includes(key);
 body+=tag('檢查 '+(c.review.length+1)+'／5')+'<h3>'+controls[key]+'</h3>'+(key==='gps'?(c.gps?'一次定位已到期。':'你沒有開啟定位。')+'航行簿仍記著你'+(c.gps?'自動':'手動')+'選的「'+c.port+'港」。':c.active[key]?access?'這項權限已開啟。下一次還要用嗎？':'這裡有一份你的資料。要怎麼處理？':access?'未開啟，不需要撤回。':'這裡沒有你的資料。');
 actions=c.active[key]?btn('remove',access?'關閉權限':key==='league'?'請聯賽站撤下成績':'刪除這一份')+btn('keep',access?'繼續允許':'保留這一份'):btn('ok','已確認',primary);
 }else{
 body+=Object.entries(controls).map(([k,t])=>row(t,k==='gps'&&c.gps?'已到期':['gps','notify'].includes(k)?c.active[k]?'開啟':'關閉':c.active[k]?'保留':'無資料')).join('');
 actions=btn('finish','迎戰 RELAY',primary);
 }break;
 }
 case 'relay':{
  const link=relays(c)[c.broken];
  title=link.title;
  visual=relayArt(c.broken);
  body=tag('章末魔王 · RELAY')+tag('已拆解 '+c.broken+'／3')+'<p>轉送核心把兩件事錯接在一起了。找出證據，切斷連線。</p><h3>'+link.claim+'</h3>';
  actions=link.options.map((x,i)=>btn(i,x,'flight-wide')).join('');break;
 }
 case 'clear':
  title='三條錯接的線，都斷開了。';
  visual=relayArt(3,c.lastCut);
  body='RELAY 靜了下來。螢幕上只剩一行字。「紀錄說得出你飛了幾步，卻說不出你為什麼出發。」';
  actions=btn('leave','回到走廊找 RIN',primary);break;
 default:throw Error('Unknown flight panel '+c.stage);
 }
 if(['reward','gps','port','notify'].includes(c.stage)){
   const topic={reward:'PING · MIO',gps:'定位權限',port:'手動選港',notify:'通知權限'}[c.stage];
   return '<div class="phone-shell"><div class="phone-status"><b>NULL PHONE</b><span>星港快遞</span></div><div class="phone-conversation-header">'+(visual||icon(1))+'<b>'+topic+'</b></div><div class="phone-content"><h2 tabindex="-1">'+title+'</h2><p>'+body+'</p><div class="phone-replies">'+actions+'</div><small>模擬操作，不會讀取裝置權限。</small></div></div>';
 }
 const room=['files','desk'].includes(c.stage)?'<img class="archive-room" alt="星港資料室" src="assets/ch34/5.webp">':'';
 return '<div class="flight-visual">'+room+(visual||'<div class="flight-orbit">'+ship+'</div>')+'</div><article><div class="flight-kicker">星港快遞　/　'+(c.stage==='fly'?'航行中':'第三章')+'</div><h2 tabindex="-1">'+title+'</h2><div class="flight-body">'+body+'</div><p class="flight-note" role="status">'+c.feedback+'</p><div class="flight-actions">'+actions+'</div><small>虛構服務演練 · 不讀取裝置權限、不外傳。學習進度保存在本機。</small></article>';
}

export class FlightView{
 constructor(root,act){
  this.relayArt=new ArtGate(['7','2','6-1','6-3','6-5','6-11']);
  this.screen=root.querySelector('#flight-screen');
  let drag=null;
  const place=(chip,bin)=>{
   if(chip==null){this.screen.querySelector('.flight-note').textContent='先選一張卡片。';return}
   drag=null;act((this.screen.dataset.stage==='proof'?'link':'file')+chip+'-'+bin);
  };
  this.screen.addEventListener('dragstart',ev=>{
   const chip=ev.target.closest('[data-chip]');if(!chip)return;
   drag=chip.dataset.chip;ev.dataTransfer.setData('text/plain',drag);
  });
  this.screen.addEventListener('dragover',ev=>{if(drag!=null&&ev.target.closest('[data-bin]'))ev.preventDefault()});
  this.screen.addEventListener('drop',ev=>{
   const bin=ev.target.closest('[data-bin]');if(!bin||drag==null)return;
   ev.preventDefault();place(drag,bin.dataset.bin);
  });
  this.screen.addEventListener('dragend',()=>{drag=null});
  this.screen.addEventListener('click',ev=>{
   if(['files','proof'].includes(this.screen.dataset.stage)){
    const chip=ev.target.closest('[data-chip]'),bin=ev.target.closest('[data-bin]');
    if(chip){
     for(const el of this.screen.querySelectorAll('[data-chip]'))el.setAttribute('aria-pressed',String(el===chip));
     this.screen.querySelector('.flight-note').textContent='已選「'+chip.textContent+'」，再選放置位置。';
     return;
    }
    if(bin)return place(this.screen.querySelector('[data-chip][aria-pressed="true"]')?.dataset.chip,bin.dataset.bin);
   }
   const action=ev.target.closest('[data-flight]')?.dataset?.flight;
   if(action)act(action);
  });
  document.addEventListener('keydown',ev=>{
   if(this.screen.hidden||!['fly','archive'].includes(this.screen.dataset.stage)||ev.ctrlKey||ev.altKey||ev.metaKey)return;
   const key={arrowup:'up',arrowdown:'down',arrowleft:'left',arrowright:'right',w:'up',s:'down',a:'left',d:'right'}[ev.key.toLowerCase()];
   if(key){ev.preventDefault();if(!ev.repeat)act(key)}
  });
 }
 render(c){
  if(['archive','files','desk'].includes(c.stage))this.relayArt.prepare();
  if(['proof','relay','clear'].includes(c.stage)&&!this.relayArt.ready){
   this.screen.hidden=false;this.screen.dataset.stage='loading';
   if(this.relayArt.wait(this.screen.querySelector('.flight-panel'),'RELAY',()=>this.render(c)))return;
  }
  const previous=this.screen.dataset.stage,focus=document.activeElement?.dataset?.flight;
  this.screen.hidden=false;this.screen.dataset.stage=c.stage;
  this.screen.dataset.hit=c.lastCut!=null?'cut':c.stage==='proof'&&c.feedback?'miss':'';
  this.screen.classList.toggle('flight-aurora',c.rescues?.length===3);this.screen.classList.toggle('flight-gold',Boolean(c.gold));
  this.screen.querySelector('.flight-panel').innerHTML=flightPanel(c);
  const same=previous===c.stage&&focus?this.screen.querySelector('[data-flight="'+focus+'"]'):null;
  (same||this.screen.querySelector('h2')).focus({preventScroll:true});
  if(['files','proof'].includes(c.stage))this.screen.querySelector('[data-chip]')?.focus({preventScroll:true});
  if(previous!==c.stage||['files','desk','proof'].includes(c.stage))this.screen.scrollTop=0;
 }
 close(){this.screen.hidden=true}
}
