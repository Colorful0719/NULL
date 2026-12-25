import {routes,labels,cards,flow,controls,categories,relays} from '../ch3/Flight.js';

const btn=(id,label,style='')=>'<button type="button" class="'+style+'" data-flight="'+id+'">'+label+'</button>';
const tag=t=>'<span class="flight-tag">'+t+'</span>';
const ship='<svg viewBox="0 0 32 32" aria-hidden="true"><path fill="#ce76ff" d="M12 21h8v6h-2v4h-4v-4h-2z"/><path fill="currentColor" d="M14 1h4v4h3v5h3v5h4v5h3v7h-6v-3h-5v-4h-8v4H7v3H1v-7h3v-5h4v-5h3V5h3z"/><path fill="#112659" d="M14 8h4v4h2v5h-8v-5h2z"/></svg>';
function relayArt(n){
 const links=[0,1,2].map((i)=>'<g transform="rotate('+(120*i)+' 100 100)" opacity="'+(i<n?0.18:1)+'"><path d="M100 20V68" stroke="#e99aff" stroke-width="4" stroke-dasharray="6 4"/><path d="M100 4 116 20 100 36 84 20Z" fill="#24134a" stroke="#f4b4ff" stroke-width="3"/><path d="M94 20h12" stroke="#fff" stroke-width="4"/></g>').join('');
 return '<svg viewBox="0 0 200 200" role="img" aria-label="轉送核心，剩餘 '+(3-n)+' 條連線"><circle cx="100" cy="100" r="80" stroke="#97bbff" stroke-dasharray="1 6" fill="#14183f"/>'+links+'<path d="M100 46 146 74 146 126 100 154 54 126 54 74Z" fill="#132243" stroke="#8feffc" stroke-width="3"/><path d="M60 100Q100 46 140 100Q100 154 60 100" fill="#7ddcf0"/><circle cx="100" cy="100" r="23" fill="#0d1130"/><circle cx="100" cy="100" r="12" fill="'+(n===3?'#80ffcd':'#ff8cd3')+'"/><circle cx="106" cy="94" r="4" fill="white"/></svg>';
}
function grid(c){
 const r=routes[c.round];
 const pending=!c.rescues?.includes(c.round);
 const cell=p=>'第 '+(Math.floor(p/5)+1)+' 列，第 '+(p%5+1)+' 欄';
 const info='五乘五星圖。飛船'+cell(c.pos)+'。終點'+cell(r.goal)+(pending?'。小艇'+cell(r.pickup):'。已救援')+'。岩石：'+r.rocks.map(cell).join('、');
 const offset=c.from==null?'':' style="--dx:'+((c.from%5-c.pos%5)*100)+'%;--dy:'+((Math.floor(c.from/5)-Math.floor(c.pos/5))*100)+'%"';
 return '<div class="flight-grid" role="img" aria-label="'+info+'">'+Array.from({length:25},(_,i)=>{
 const kind=i===c.pos?'ship':i===r.goal?'goal':r.rocks.includes(i)?'rock':i===r.pickup&&pending?'beacon':'space';
 return '<span class="f-'+kind+'"'+(kind==='ship'?offset:'')+'>'+(kind==='ship'?ship:kind==='goal'?'★':kind==='beacon'?'◆':'')+'</span>';
 }).join('')+'</div>';
}
export function flightPanel(c){
 const steps=c.steps+' 步',eff=c.steps<=12?'精準航行':'探索航行';
 const primary='flight-primary';
 let title,body='',actions='',visual='';
 const row=(key,value)=>'<div class="flight-row"><span>'+key+'</span><b>'+value+'</b></div>';
 const choice=(yes,no)=>btn('allow',yes,primary)+btn('deny',no);
 switch(c.stage){
 case 'reward':
 title='出發前，想換艘船嗎？';
 body='送出預設代號「小彗星」，星港會把它存進玩家名冊，送你一艘金色飛船。兩種船速度相同。也可以不填，靠救援解鎖極光船。';
 actions=btn('gold','送出「小彗星」・領金船',primary)+btn('skip','不提供・用藍船');
 visual='<div class="flight-pair">'+ship+ship+'</div>';break;
 case 'gps':
 title='要自動選港口嗎？';
 body='星港可以讀取一次模擬位置，找出最近的港口。手動選也能配送，不影響獎勵。';
 actions=btn('allow','允許這次定位',primary)+btn('manual','不允許・自己選');break;
 case 'port':
 title='選一座出發港';body='選擇要停靠的港口，不需要提供你的位置。';actions=btn('月灣','月灣')+btn('星礁','星礁');break;
 case 'notify':
 title='送達時要提醒嗎？';body='已'+(c.gps?'依模擬位置自動選擇':'手動選擇')+c.port+'港。允許通知後，完成配送會有一則站內提醒。關閉通知也能看紀錄。';
 actions=choice('允許通知','不用提醒');break;
 case 'fly':
 title=['01　月台出發','02　穿過星礁','03　最後的信標'][c.round];visual=grid(c);
 body=tag(c.port+'港')+tag(steps)+tag('救援 '+(c.rescues?.length||0)+'／3')+'<p>方向鍵、WASD 或點按。滑到障礙前才停。停在 ★ 送達，自動進下一趟。</p><p class="flight-extra">'+(c.rescues?.includes(c.round)?'本趟小艇已救援 ✓':'選做：先停在 ◆ 救小艇。救滿三艘換極光船。')+'</p>';
 actions='<div class="flight-pad">'+Object.keys(labels).map(k=>btn(k,({up:'↑',left:'←',right:'→',down:'↓'})[k]+labels[k])).join('')+'</div>'+btn('reset','本趟重飛')+btn('hint','航線提示');break;
 case 'result':
 title='三趟全數送達！';
 if(c.rescues?.length===3)visual='<div class="flight-orbit">'+ship+'</div>';
 body=(c.notify?tag('新通知 · 包裹已送達'):'')+row('星港航行簿',steps+' · '+eff)+row('救援 '+(c.rescues?.length||0)+'／3',c.rescues?.length===3?'極光船已解鎖':'本局最短路線 9 步')+row('各趟步數',c.legs.join(' ／ '))+row('重飛次數',c.retries)+'<p>要參加聯賽嗎？另一個服務「聯賽站」會收到本局步數，用隨機編號登上成績表。兩邊各存一份。</p>';
 actions=btn('share','送出步數・參加聯賽',primary)+btn('keep','只留在星港');break;
 case 'receipt':
 title=c.shared?'聯賽站已收到步數':'步數只留在星港';
 body=row('星港名冊',c.gold?'小彗星':'未填代號')+row('星港航行簿',c.port+'港 · '+steps)+row('聯賽站',c.shared?'已收到 '+steps:'沒收到')+'<p>RIN 想知道，明明沒填步數，怎麼會有這本航行簿？</p>';
 actions=btn('back','回走廊找 RIN',primary);break;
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
  visual=relayArt(3);
  body='RELAY 靜了下來。螢幕上只剩一行字。「紀錄說得出你飛了幾步，卻說不出你為什麼出發。」';
  actions=btn('leave','回到走廊找 RIN',primary);break;
 default:throw Error('Unknown flight panel '+c.stage);
 }
 return '<div class="flight-visual">'+(visual||'<div class="flight-orbit">'+ship+'</div>')+'</div><article><div class="flight-kicker">星港快遞　/　'+(c.stage==='fly'?'航行中':'第三章')+'</div><h2 tabindex="-1">'+title+'</h2><div class="flight-body">'+body+'</div><p class="flight-note" role="status">'+c.feedback+'</p><div class="flight-actions">'+actions+'</div><small>虛構服務演練 · 不讀取裝置權限、不外傳。學習進度保存在本機。</small></article>';
}

export class FlightView{
 constructor(root,act){
  this.screen=root.querySelector('#flight-screen');
  this.screen.addEventListener('click',ev=>{
   const action=ev.target.closest('[data-flight]')?.dataset?.flight;
   if(action)act(action);
  });
  document.addEventListener('keydown',ev=>{
   if(this.screen.hidden||this.screen.dataset.stage!=='fly'||ev.ctrlKey||ev.altKey||ev.metaKey)return;
   const key={arrowup:'up',arrowdown:'down',arrowleft:'left',arrowright:'right',w:'up',s:'down',a:'left',d:'right'}[ev.key.toLowerCase()];
   if(key){ev.preventDefault();if(!ev.repeat)act(key)}
  });
 }
 render(c){
  const previous=this.screen.dataset.stage,focus=document.activeElement?.dataset?.flight;
  this.screen.hidden=false;this.screen.dataset.stage=c.stage;
  this.screen.classList.toggle('flight-aurora',c.rescues?.length===3);this.screen.classList.toggle('flight-gold',Boolean(c.gold));
  this.screen.querySelector('.flight-panel').innerHTML=flightPanel(c);
  const same=previous===c.stage&&focus?this.screen.querySelector('[data-flight="'+focus+'"]'):null;
  (same||this.screen.querySelector('h2')).focus({preventScroll:true});
  if(previous!==c.stage)this.screen.scrollTop=0;
 }
 close(){this.screen.hidden=true}
}
