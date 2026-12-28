import {texts,names,modes,recipients,sent,exposed,result,waves,hurdle} from './Signal.js';
const btn=(a,t,cls='')=>'<button type="button" data-ping="'+a+'" class="'+cls+'"'+(cls==='on'?' aria-pressed="true"':'')+'>'+t+'</button>';
const next=(a,t)=>btn(a,t,'next');
const box=(who,t)=>'<div class="sig-bubble"><b>'+who+'</b>'+t+'</div>';
const track='<svg class="relay-track" viewBox="0 0 360 88" role="img" aria-label="運動會跑道，兩隻手傳遞接力棒"><rect width="360" height="88" rx="13" fill="#a74940"/><path d="M0 12H360M0 44H360M0 76H360" stroke="#ffc5a1" stroke-width="2"/><path d="M24 30h20m-8-8 8 8-8 8M312 58h20m-8-8 8 8-8 8" stroke="#ffe6bf" stroke-width="4" fill="none"/><path d="M55 88V66h24V55h28V44h33v20h-19v12H94v12" fill="#53c4df"/><path d="M106 45h18V34h26v-6h12v26h-16v8h-40" fill="#ffd09b"/><g transform="rotate(-13 180 44)"><rect x="124" y="34" width="112" height="20" rx="6" fill="#171f44"/><rect x="127" y="35" width="106" height="15" rx="4" fill="#ffdf56"/><path d="M137 39h87" stroke="#fff7bf" stroke-width="3"/></g><path d="M202 18h20v8h28v25h-28v-6h-25V34h15V25h-10Z" fill="#e6a373"/><path d="M240 28h16V16h18V0h38v17h-18v16h-19v16h-35Z" fill="#8fe8ce"/><path d="M142 42v15m9-17v15m74-33v15" stroke="#ffcc98" stroke-width="7" stroke-linecap="round"/></svg>';
const thread=(ids,source=true)=>ids.map(i=>box(source?(i===0?'MIO':'RIN'):'文字片段',texts[i])).join('');
const select=(items,key,v)=>'<div class="sig-options">'+items.map((x,i)=>btn(key+i,x,i===v?'on':'')).join('')+'</div>';
const responses=c=>(c.asked.includes('mio')?box('MIO','早自習、操場和水壺可以提醒全班。RIN 的話要問她。'):btn('mio','私訊問 MIO'))+(c.asked.includes('rin')?box('RIN','只跟 KAI 說想請他陪練。被怪的事情，連 KAI 也不要說。'):btn('rin','問問 RIN'));
function field(c,w,p){
 const runner='<svg viewBox="0 0 32 32" aria-label="持棒跑者"><circle cx="17" cy="6" r="5" fill="#ffdda9"/><path d="M14 10l7 3-4 10-8-3" fill="#1be0ec"/><path stroke="#142c56" fill="none" stroke-width="4" d="M15 21l-6 6H3m13-6 7 3 2 7M13 12l-6 1-3 5m14-5 5 5 5-6"/><path stroke="#ffec46" stroke-width="4" d="M27 14l3-10"/></svg>';
 return '<div class="baton">'+Array.from({length:45},(_,i)=>{
  const x=i%9,y=Math.floor(i/9),gate=x===8&&y%2===0;
  return '<span class="'+(gate?'exchange':'')+'">'+(p.x===x&&p.y===y?runner:hurdle(c,x,y)?'🚧':gate?'ABC'[y/2]:'')+'</span>';
 }).join('')+'</div>'+w.ports.map((v,i)=>'<div>'+'ABC'[i]+'　'+v+((p.hint||c.assist||(c.laneMap&&c.round===2))&&w.target[p.leg]===i?' ◀':'')+'</div>').join('');
}
export function panel(c){
 let title='',left='',body='',actions='',channel='PING　/　私人對話';
 switch(c.stage){
 case 'invite':
 title='不能轉傳的那句話';
 left=box('MIO → RIN　16:08','班群在問明天幾點練大隊接力。我直接截圖貼上去比較快，可以嗎？')+box('RIN → MIO','等一下！截圖會把我剛才說的話也一起傳出去。');
 body=track+'運動會倒數三天。上次大隊接力練習，RIN 交棒時掉了棒。下課鐘響了，班群跳出一則訊息。「明天還要練嗎？要帶什麼？」<p>回走廊右上方找 RIN。也可以先問 MIO、KAI，或查看左側公布欄。</p>';
 actions=next('go','回到校園走廊');break;
 case 'kai':case 'board':case 'mio':
 title=({kai:'跑道旁的 KAI',board:'運動會布告欄',mio:'先聽 MIO 怎麼說'})[c.stage];
 left=box(({kai:'KAI',mio:'MIO',board:'五、六年級大隊接力'})[c.stage],({kai:'我明天可以早點到操場。對了，上次有人收回班群照片，我存下來的那張還在耶。來，我陪你練內側交棒，最後一棒可以走中間！',mio:'練習時間可以傳到班群。RIN 那兩句，要分開問她願不願意。',board:'明天早自習在操場集合。帶水壺、穿運動鞋，先練習交棒。記住接棒位置，最後一棒會標出隊友。'})[c.stage]);
 body='RIN 在走廊右上方等你。';actions=next('back','回走廊');break;
 case 'compose':
 title='陪 RIN 選擇傳給誰';
 left='<p>MIO ↔ RIN　兩人的私訊紀錄</p>'+texts.map((t,i)=>btn('msg'+i,(sent(c).includes(i)?'✓ ':'○ ')+(i===0?'MIO':'RIN')+'　'+t,sent(c).includes(i)?'on':'')).join('')+'<small>'+(c.mode===1?'整頁截圖會帶出所有對話和姓名。':'點訊息選取或取消，可選多句。')+'</small>';
 body=responses(c)+'<h3>怎麼分享？</h3>'+select(modes,'mode',c.mode)+'<h3>讓誰看？</h3>'+select(recipients,'to',c.to);
 actions=next('preview','先看收件畫面');break;
 case 'preview':
 title=c.to?'送出前，換個位置看':'先保留私訊';
 channel='預覽　/　尚未送出';
 left='<p>'+recipients[c.to]+'</p>'+(c.to?(c.mode===1?'<b>截圖 · MIO ↔ RIN　16:08</b>':c.mode===2?'<b>已標明原傳送者的轉傳內容</b>':'<b>RIN 複製的文字</b>')+thread(sent(c),c.mode!==0):thread([0,1,2]));
 body=c.to?'原本只有 MIO 和 RIN。現在「'+recipients[c.to]+'」將收到上面的內容。<p>對方可以另外存下來。想換對象、少傳一句，或先問問看嗎？</p>':'不傳出這段對話。請 MIO 重新寫：「明天早自習請到操場練大隊接力，記得帶水壺！」';
 actions=btn('edit','回去調整')+next('send',c.to?'模擬送出':'請 MIO 另發公告');break;
 case 'after':
 title=c.to?'訊息到了，然後呢？':'公告和私訊分開了';
 channel='PING　/　'+recipients[c.to];
 left=box('收件狀態',result(c))+(c.copied?box('KAI',c.removed?'另存的那份我已經刪掉了。':'我剛剛另外存了一份，要留著嗎？'):'');
 body=consequence(c)+(c.unasked.length?'<p>送出前還沒問過 '+c.unasked.map(x=>x.toUpperCase()).join('、')+'。</p>':'')+(c.talked?'<p>你已和當事人談過。</p>':'');
 actions=(!c.talked?btn('talk','和兩人談談'):'')+(c.to&&!c.withdrawn?btn('withdraw','收回貼文'):'')+(c.copied&&!c.removed?btn('remove','請 KAI 刪副本'):'')+next('boss','調查異常訊號');break;
 case 'switch':{
 const w=waves(c)[c.round],p=c.runner||{x:0,y:2,leg:0};
 title=w.title;channel='SWITCH　/　接力 '+(c.round+1)+' · 3';
 left='<b>手中 ｜ '+w.lines[p.leg]+'</b>'+field(c,w,p);
 body=p.paused?'暫停中，進度已保留。':w.story+'<p>方向鍵或 WASD 換道避障，到黃色格按 E 交棒。</p>';
 actions=p.paused?next('pause','繼續跑'):btn('left','←')+btn('up','↑')+btn('down','↓')+btn('right','→')+next('pass','交棒')+btn('hint','看提示')+btn('retry','重跑這一棒')+btn('pause','暫停')+(c.round===2&&c.copied&&!c.removed?btn('remove','請 KAI 刪副本'):'')+(c.round===2&&exposed(c)&&!c.withdrawn?btn('withdraw','收回訊息'):'');break;
 }
 case 'quiet':case 'complete':
 title=c.stage==='quiet'?'運動會當天 · 接力區':'第四章完成';channel='SPORTS DAY　/　大隊接力';
 left=box('分享前的確認',!c.to?'保留私訊，另外通知全班':c.asked.length?'問過 '+c.asked.map(x=>x.toUpperCase()).join('、'):'沒有先詢問')+box('你的選擇',c.to?modes[c.mode]+' · '+sent(c).map(i=>names[i]).join('、')+' → '+recipients[c.to]:'保留原對話')+box('最後的狀態',result(c)+(c.talked?'你也和當事人談過。':''));
 body=finishLine(c)+box('MIO','你願意告訴我，不代表我可以告訴全班。')+box('NULL','照片、位置、遊戲紀錄，還有你說過的話……把它們放在一起，會看見誰？');
 actions=c.stage==='quiet'?next('reflect','想想這次的選擇'):btn('replay','重玩第四章')+next('menu','回主選單');break;
 default:throw Error('Unknown communication stage');
 }
 return '<header><b>04　不能轉傳的那句話</b>'+btn('menu','儲存 · 主選單')+'</header><div class="sig-pair"><aside><div class="sig-channel">'+channel+'</div>'+left+'</aside><article><h2 tabindex="-1">'+title+'</h2>'+body+'<p role="status">'+c.notice+'</p><footer>'+actions+'</footer><small>虛構通訊演練 · 不會傳送真實訊息</small></article></div>';
}

function consequence(c){
 const ids=sent(c);
 if(!c.to)return box('班群 · MIO','明天早自習到操場練大隊接力，記得帶水壺！')+box('RIN','謝謝你另外寫，這樣我就放心了。');
 if(c.withdrawn)return box('RIN',c.removed?'謝謝你也處理了 KAI 的副本。':'訊息收回了，但已經看過的人可能還記得。');
 if(ids.includes(2))return (c.to===2?box('班群 · 同學','RIN 是不是不想跑了？明天要換人嗎？'):box('KAI','我不知道她上次掉棒後這麼難過。'))+box('RIN',c.to===2?'我沒有說要換人……那句話我只想跟 MIO 說。':'我只想請 KAI 陪練，沒有要告訴他原因。');
 if(ids.includes(1)&&c.to===2)return box('班群 · 同學','RIN 要找人陪練嗎？')+box('RIN','我只想私下問 KAI，怎麼全班都知道了？');
 if(ids.includes(1))return box('KAI','沒問題！我明天早點到，陪她練幾次交棒。')+box('RIN','這樣我就比較安心了。');
 return c.to===2?box('班群 · KAI','收到！明天早自習，操場見。')+box('RIN','班群看得到集合通知了，謝謝你沒貼其他的話。'):box('KAI','收到，我會記得帶水壺。')+box('MIO','那我再通知其他同學。');
}
function finishLine(c){
 const line=exposed(c)?c.withdrawn?'謝謝你幫忙收回。下次轉傳前，我想自己決定哪一句給誰看。':sent(c).includes(2)?'我只想跟 MIO 說掉棒後的心情。現在誰還看得到，我想跟你一起確認。':'我只想請 KAI 陪練。下次麻煩你先問我，別直接貼到班群。':c.to===1&&sent(c).includes(1)&&!c.withdrawn?'KAI 陪我練了幾次。他不用知道我的心事，也能幫我。':'謝謝你讓我自己決定，那天的心情要跟誰說。';
 return track+'<p>RIN 伸出手，接穩了你交出的棒子。比賽結束後，她在跑道旁等你。</p>'+box('RIN',line);
}
