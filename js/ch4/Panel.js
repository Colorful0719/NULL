import {texts,names,modes,recipients,sent,exposed,result,consent,retaining,waves,hurdle} from './Signal.js';
const btn=(a,t,cls='')=>'<button type="button" data-ping="'+a+'" class="'+cls+'"'+(cls==='on'?' aria-pressed="true"':'')+'>'+t+'</button>';
const next=(a,t)=>btn(a,t,'next');
const box=(who,t)=>'<div class="sig-bubble"><b>'+who+'</b>'+t+'</div>';
const thread=(ids,source=true)=>ids.map(i=>box(source?(i===0?'MIO':'RIN'):'文字片段',texts[i])).join('');
const select=(items,key,v)=>'<div class="sig-options">'+items.map((x,i)=>btn(key+i,x,i===v?'on':'')).join('')+'</div>';
const responses=c=>(c.asked.includes('mio')?box('MIO','早自習、操場和水壺可以提醒全班。RIN 的話要問她。'):btn('mio','私訊問 MIO'))+(c.asked.includes('rin')?box('RIN','只跟 KAI 說想請他陪練。被怪的事情，連 KAI 也不要說。'):btn('rin','問問 RIN'));
const sports=(file,cls,alt='')=>'<img class="'+cls+'" src="assets/ch34/'+file+'.webp" draggable="false" alt="'+alt+'">';
function network(c,w,p){
 const nodes=Array.from({length:45},(_,i)=>{
  const x=i%9,y=Math.floor(i/9),here=x===p.x&&y===p.y,port=x===8&&y%2===0;
  return '<div class="lane-cell'+(here&&port?' handoff':'')+'">'+(hurdle(c,x,y)?'<i class="noise45">×</i>':here?'<i class="carrier packet45">✉</i>':'')+(port?'<b>'+'ABC'[y/2]+'</b>':'')+'</div>';
 }).join('');
 return '<div class="net45"><div class="race-grid">'+nodes+'</div></div><div class="destinations">'+w.ports.map((name,i)=>'<b>'+'ABC'[i]+'　'+name+((p.hint||c.assist||c.mioGuide&&c.round===0)&&w.target[p.leg]===i?' ◀':'')+'</b>').join('')+'</div><div class="baton-cue" role="status">'+(p.paused?'已暫停':'將信封送到右側收件端')+'</div>';
}
function field(c,w,p){
 const mates=['KAI','RIN','MIO'];
 const base=c.team?[0,4,12][p.leg]:c.round===0?(p.leg===0?12:8):0;
 const ports=w.ports.map((name,i)=>{
  const role=mates.includes(name)?name:null;
  const label=name+((p.hint||(!c.team&&c.assist)||c.mioGuide&&c.round===0||((c.team?c.team.mark:c.laneMap)&&c.round===2))&&w.target[p.leg]===i?' ◀':'');
  return {role,label,frame:4*(1+mates.indexOf(role))};
 });
 const grid=Array.from({length:45},(_,i)=>{
  const x=i%9,y=Math.floor(i/9),gate=x===8&&y%2===0,here=p.x===x&&p.y===y;
  const mate=ports[y/2];
  const person=mate?.role?sports('9-'+mate.frame,'waiting ready-run',mate.role)+sports('9-'+(mate.frame+3),'waiting reach',mate.role):'<strong class="group-port">'+(mate?.label.includes('班群')?'群':'私')+'</strong>';
  const receiver=gate?sports('10-3','zone')+person+'<b>'+mate.role+'</b>':'';
  const player=here?sports('9-'+(base+1),'carrier','持棒跑者')+(gate?sports('9-'+(base+2),'carrier reach','交棒'):''):'';
  return '<div class="lane-cell'+(gate&&here?' handoff':'')+'">'+receiver+player+(hurdle(c,x,y)?'<span class="barrier48" data-barrier="'+x+'-'+y+'">'+sports('10-'+(x===3?1:2),'hurdle','障礙')+'</span>':'')+'</div>';
 }).join('');
 const onMark=p.x===8&&p.y%2===0;
 return '<div class="race-view"><div class="race-grid">'+grid+'</div></div><div class="destinations">'+ports.map(t=>'<b>'+t.label+'</b>').join('')+'</div>'+
 '<div class="baton-cue" role="status">'+(p.paused?'已暫停':onMark?(p.steady?'輔助中 · 可交棒':'等隊友伸手…'):'跑向 '+w.ports[w.target[p.leg]]+' 的黃色交棒區')+'</div>';
}
export function panel(c){
 let title='',left='',body='',actions='',channel='PING　/　私人對話';
 switch(c.stage){
 case 'invite':
 if(!c.read)return '<header><b>放學後　16:08</b>'+btn('menu','儲存 · 主選單')+'</header><div class="lock44">'+btn('read','<span class="phone-notification-mark">P</span><b>PING · MIO</b><br>班群在問練習時間，可以直接傳截圖嗎？<br><small>點開通知</small>')+'</div>';
 title='不能轉傳的那句話';
 left=box('MIO → RIN　16:08','班群在問明天幾點練大隊接力。我直接截圖貼上去比較快，可以嗎？')+box('RIN → MIO','等一下！截圖會把我剛才說的話也一起傳出去。');
 body='運動會倒數三天。上次大隊接力練習，RIN 交棒時掉了棒。下課鐘響了，班群跳出一則訊息。「明天還要練嗎？要帶什麼？」<p>回走廊右上方找 RIN。也可以先問 MIO、KAI，或查看左側公布欄。</p>';
 actions=next('go','回到校園走廊');break;
 case 'walk':return '';
 case 'breakSim':
 title='模擬已存檔';left=box('MIO','我幫你守著訊號，想繼續就回來。');body='已完成 '+(c.tasks||0)+' / 3';actions=next('resumeSim','繼續模擬')+btn('restartSim','重試模擬')+btn('hallPause','回走廊 · 找 RIN 續玩')+btn('menu','存檔離開');break;
 case 'doneSim':
 channel='SWITCH · 模擬結果';title='三件事都辦好了';left=box('MIO','全班收到集合通知了。')+box('KAI','陪練的事就我們知道。明早見！')+box('RIN','謝謝你把我的心事留在這裡。');body='已完成 3 / 3 · 剩餘 0<br>模擬不會改變先前轉傳的紀錄。回校園找朋友準備，或直接走到南側操場。';actions=next('returnHall','模擬完成，回到走廊');break;
 case 'sideline':
 title='RIN · 接力前';left=box('RIN',trustLine(c));body='從走廊中央往下走，到南側出口前往操場。';actions=(c.team&&!c.team.pace?btn('pace','陪 RIN 練習喊拍子，延長交棒時間'):'')+btn('reopen','打開 PING 看紀錄')+next('back','回到走廊');break;
 case 'kai':case 'board':case 'mio':
 title=({kai:'跑道旁的 KAI',board:'運動會布告欄',mio:'先聽 MIO 怎麼說'})[c.stage];
 left=box(({kai:'KAI',mio:'MIO',board:'五、六年級大隊接力'})[c.stage],({kai:'我明天可以早點到操場。對了，上次有人收回班群照片，我存下來的那張還在耶。來，我陪你練內側交棒，最後一棒可以走中間！',mio:'練習時間可以傳到班群。RIN 那兩句，要分開問她願不願意。我會標出第一棒原本的收件人。',board:'明天早自習在操場集合。帶水壺、穿運動鞋，先練習交棒。記住接棒位置，最後一棒會標出隊友。'})[c.stage]);
 body=c.walking?'從中央走廊往下走到南側出口。':'RIN 在走廊右上方等你。';actions=next('back','回走廊');
 if(c.team){
  if(c.stage==='kai'){left=box('KAI','可以幫我收內側的練習欄架嗎？這樣跑到後段就不用再繞路。');if(!c.team.train)actions=btn('train','一起搬開欄架')+actions}
  if(c.stage==='board')left=box('接棒表','你 → KAI → MIO → RIN。拿著這張表，去右邊找 MIO 標位置。');
  if(c.stage==='mio'){left=box('MIO',c.laneMap?'有接棒表了！一起貼上指路色帶吧。':'左邊布告欄有接棒表，幫我記下順序，回來一起標位置。');if(c.laneMap&&!c.team.mark)actions=btn('mark','一起標記接棒位置')+actions}
 }break;
 case 'compose':
 title='陪 RIN 選擇傳給誰';
 left='<p>MIO ↔ RIN　兩人的私訊紀錄</p>'+texts.map((t,i)=>btn('msg'+i,(sent(c).includes(i)?'✓ ':'○ ')+(i===0?'MIO':'RIN')+'　'+t,sent(c).includes(i)?'on':'')).join('')+'<small>'+(c.mode===1?'整頁截圖會帶出所有對話和姓名。':'長按一則訊息直接選取轉傳，輕點可複選。')+'</small>';
 body=responses(c)+'<h3>怎麼分享？</h3>'+select(modes,'mode',c.mode)+'<h3>讓誰看？</h3>'+select(recipients,'to',c.to);
 actions=next('preview','先看收件畫面');break;
 case 'preview':
 title=c.to?'送出前，換個位置看':'先保留私訊';
 channel='預覽　/　尚未送出';
 left='<p>'+recipients[c.to]+'</p>'+(c.to?(c.mode===1?'<b>截圖 · MIO ↔ RIN　16:08</b>':c.mode===2?'<b>已標明原傳送者的轉傳內容</b>':'<b>RIN 複製的文字</b>')+thread(sent(c),c.mode!==0):thread([0,1,2]));
 body=c.to?'原本只有 MIO 和 RIN。現在「'+recipients[c.to]+'」將收到上面的內容。<p>對方可以另外存下來。想換對象、少傳一句，或先問問看嗎？</p>':'不傳出這段對話。請 MIO 重新寫：「明天早自習請到操場練大隊接力，記得帶水壺！」';
 body+=box('本次分享範圍',consent(c));
 const issues=sent(c).filter(i=>i===2||i===1&&c.to===2);
 const missing=sent(c).filter(i=>!c.asked.includes(i?'rin':'mio'));
 const warning=!c.to?'':issues.length?'超出同意範圍 · '+issues.map(i=>names[i]).join('、'):missing.length?'尚未取得同意 · '+missing.map(i=>names[i]).join('、'):'';
 actions=(warning?'<strong role="alert" class="scope46">'+warning+'</strong>':'')+btn('edit','回去調整')+next('send',c.to?'模擬送出':'請 MIO 另發公告');break;
 case 'after':
 title=c.to?'訊息到了，然後呢？':'公告和私訊分開了';
 channel='PING　/　'+(c.to?recipients[c.to]:'班群 · 新公告');
 left=(c.to===1&&!c.copied&&c.contacted?box('KAI','收到，我會刪除留存的內容。'):'')+(c.to&&!c.withdrawn?thread(sent(c),c.mode!==0):'')+box('收件狀態',result(c))+(c.copied?box('KAI',c.removed?'另存的那份我已經刪掉了。':'我剛剛另外存了一份，要留著嗎？'):'');
 body=consequence(c)+(c.unasked.length?'<p>送出前還沒問過 '+c.unasked.map(x=>x.toUpperCase()).join('、')+'。</p>':'')+(c.talked?'<p>你已和當事人談過。</p>':'');
 actions=(!c.talked?btn('talk','和兩人談談'):'')+(c.to&&!c.withdrawn?btn('withdraw','收回貼文'):'')+(c.copied&&!c.removed?btn('remove','請 KAI 刪副本'):'')+(c.to&&!c.contacted&&(c.to===2||!c.copied)?btn('contact',c.to===2?'請班群成員刪除副本':'聯絡 KAI 確認刪除'):'')+next('boss',c.walking?'回到校園':'進入 SWITCH · 訊息模擬');break;
 case 'switch':{
 const w=waves(c)[c.round],p=c.runner||{x:0,y:2,leg:0};
 title=w.title;channel='運動會　/　大隊接力';
 if(c.team&&c.round===0&&c.tasks!==1){
  channel='SWITCH · 已完成 '+(c.tasks||0)+' / 3 · 剩餘 '+(3-(c.tasks||0));
  title=c.tasks?'留給兩個人的話':'幫忙集合全班';
  left=c.tasks?box('RIN',texts[2])+box('KAI','陪練沒問題。我只收到時間，其他事等她想說再說。'):box('MIO',texts[0])+box('RIN','我的陪練邀請先別貼出去喔。');
  body=c.tasks?'把心事留在原對話，不再產生新的副本。':'MIO：幫我單獨貼這一則到班群，好嗎？';
  actions=next(c.tasks?'keep':'announce',c.tasks?'保留在原對話':'只貼集合公告')+btn('exitSim','存檔退出模擬');break;
 }
 if(c.round<2){
  channel='SWITCH　/　虛擬訊息模擬　'+(c.round+1)+' / 2';
  title=c.team?'替 RIN 約陪練':c.round?'分開傳遞':'誰先收到？';if(c.team)channel='SWITCH · 已完成 1 / 3 · 剩餘 2';
  left='<b>模擬訊息 ｜ '+w.lines[p.leg]+'</b>'+network(c,w,p);
  body=w.story+(retaining(c)?'<p>按 E 或「保留」，讓這句話留在原對話。</p>':'<p>用方向鍵或 WASD 移動信封，避開干擾。收件端亮起時按 E 傳送。</p>');
  actions=p.paused?next('pause','繼續'):btn('left','←')+btn('up','↑')+btn('down','↓')+btn('right','→')+next('pass',retaining(c)?'保留':'傳送')+btn('hint','提示')+btn('steady',p.steady?'恢復計時':'不計時輔助')+btn('retry','重新定位')+btn('pause','暫停');if(c.team)actions+=btn('exitSim','存檔退出模擬');break;
 }
 left='<b>'+sports('10-0','race-icon')+(c.team?['你','KAI','MIO'][p.leg]:c.round===0?(p.leg===0?'MIO':'RIN'):'你')+' 持棒 ｜ '+w.lines[p.leg]+'</b>'+field(c,w,p);
 if(c.team){
   title=''+w.lines[p.leg]+' · 第 '+(p.leg+1)+' / 3 棒 · 交給 '+w.ports[w.target[p.leg]];
   w.story='衝刺兩格後走一步。碰撞與搶拍 '+c.faults+' 次 · '+(c.team.train?'中線後段少一欄 ':'')+(c.team.mark?'色帶指路 ':'')+(c.team.pace?'加長交棒時間':'');
 }
 body=p.paused?'暫停中，進度已保留。':(c.team?'<progress aria-label="接力進度" max="27" value="'+(9*p.leg+p.x)+'"></progress> ':'')+w.story+'<p>方向鍵或 WASD 跑動或換道。進入黃色格，等「現在交棒」亮起再按 E 或點交棒。</p>';
 actions=p.paused?next('pause','繼續跑'):btn('left','←')+btn('up','↑')+btn('down','↓')+btn('right','→')+(c.team?btn('dash',p.cool?'調整步伐':'衝刺 F'):'')+next('pass','交棒')+btn('hint','看提示')+btn('steady',p.steady?'恢復計時':'不計時輔助')+btn('retry','重跑這一棒')+btn('pause','暫停');break;
 }
 case 'boss49':{
 const history=c.legacy49,notes=[
 history.chapters?.[0]?(history.asked?'你曾先問過照片當事人。':'照片分享前，還能再問問入鏡的人。'):'家裡的照片也可能拍進地址。',
 history.chapters?.[1]?(history.location?'活動貼文曾標示當下位置。':'活動照片沒有標示精確即時位置。'):'轉發出去的照片可能另有副本。',
 history.chapters?.[2]?(history.league?'聯賽站仍留著成績。':history.shared?'你另行撤下了聯賽成績。':'你沒有傳送聯賽成績。'):'撤權不會自動清除舊紀錄。'];
 channel='SWITCH · 賽後防衛戰　'+c.seals.length+' / 3';
 title=c.guard?'殘影核心 · ' +['追蹤鏡','複製蟲','回聲塔'][c.jam]:'防線暫時中斷';
 left='<div class="core49 layer'+c.jam+'"><span>'+['◎','▣','◉'][c.jam]+'</span><strong>護盾 '+c.guard+' / 3'+(c.shield49?' ＋ 擋板':'')+'</strong></div>'+box('前章線索',notes[c.jam])+(c.guide49?box('MIO',['檢查畫面邊角的環境資訊。','想想怎樣讓副本不再送出。','看看誰仍有讀取的權限。'][c.jam]):'');
 body=c.guard?box('RIN','運動會影片被捲進模擬器了！'+['校門後的路牌越來越清楚。','一個檔案變成了四個。','關掉畫面，定位請求又亮了。'][c.jam])+'<p>每次行動後敵人會換招。可觀察，或用夥伴道具擋下一招。</p>':'已保留接力成績。重新挑戰時，護盾和道具會補滿。';
 actions=(c.guard?btn('scan','觀察')+btn('cover','遮蔽背景')+btn('contain','攔截轉傳')+btn('revoke','撤銷權限')+['train','mark','pace'].map((k,i)=>c.team[k]&&!c.used.includes(k)?btn(k,['KAI 擋板 · 擋一次失誤','MIO 導引帶 · 顯示線索','RIN 節拍器 · 補盾'][i]):'').join(''):'')+btn('resetBoss','重新挑戰')+btn('exitBoss','返回會場');
 break;
 }
 case 'quiet':case 'complete':
 title=c.stage==='quiet'?'運動會當天 · 接力區':'第四章完成';channel='SPORTS DAY　/　大隊接力';
 left=box('RIN · 賽後',trustLine(c))+box('分享前的確認',c.asked.length?'問過 '+c.asked.map(x=>x.toUpperCase()).join('、'):'沒有先詢問')+box('有效同意 · 依送出當時判斷',consent(c))+box('你的選擇',c.to?modes[c.mode]+' · '+sent(c).map(i=>names[i]).join('、')+' → '+recipients[c.to]:'保留原對話')+box('最後的狀態',result(c)+(c.talked?'你也和當事人談過。':''));
 body=(c.team?box('三棒完成 · '+(c.faults===0?'默契十足':c.faults<4?'穩住節奏':'堅持到底'),'碰撞與搶拍 '+c.faults+' 次，夥伴協助 '+Object.keys(c.team).length+' / 3。'):'')+finishLine(c)+box('MIO','你願意告訴我，不代表我可以告訴全班。')+box('NULL','照片、位置、遊戲紀錄，還有你說過的話……把它們放在一起，會看見誰？');
 if(c.secured)left=box('守住三條防線','已停止模擬中的拼圖、轉傳和追蹤。現實裡仍須確認對方同意，並聯絡持有副本的人。')+left;
 actions=c.stage==='quiet'?(c.legacy49&&!c.secured?next('final',c.seals?'繼續防衛戰':'保護運動會影片 · 進入 SWITCH'):next('reflect','想想這次的選擇')):btn('replay','重玩第四章')+next('menu','回主選單');break;
 default:throw Error('Unknown communication stage');
 }
 if(['invite','compose','preview','after'].includes(c.stage)){
  const preview=c.stage==='preview';
  return '<div class="phone-shell ping44"><div class="phone-status"><b>NULL PHONE</b>'+btn('menu','存檔離開')+'</div><div class="phone-conversation-header"><span class="phone-avatar">P</span><b>'+channel+'</b></div><div class="phone-content"><h2 tabindex="-1">'+title+'</h2><div class="phone-thread">'+left+'</div><div class="ping-controls">'+body+'</div><p role="status">'+c.notice+'</p>'+(preview?'</div>':'')+'<footer>'+actions+'</footer>'+(preview?'':'</div>')+'</div>';
 }
 return '<header><b>'+(c.stage==='switch'&&c.round===2?'運動會　｜　大隊接力':'04　不能轉傳的那句話')+'</b>'+btn('menu','儲存 · 主選單')+'</header><div class="sig-pair"><aside><div class="sig-channel">'+channel+'</div>'+left+'</aside><article><h2 tabindex="-1">'+title+'</h2>'+body+'<p role="status">'+c.notice+'</p><footer>'+actions+'</footer>'+(c.stage==='switch'&&c.round===2?'':'<small>虛構通訊演練 · 不會傳送真實訊息</small>')+'</article></div>';
}

function trustLine(c){
 return ({trusted:'你先問過才傳，我很放心。交棒時我會揮手讓你看見！',repair:'謝謝你跟我說，也處理了副本。今天我們再一起練一次。',hurt:'我還在意那段話被傳出去。跑完我們一起確認還有誰留著，好嗎？',unsure:'下次也先讓我看看你要傳的內容，好嗎？'})[c.trust]||'我們一起跑完最後一棒。';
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
 return sports('11','race-finale','運動會結束，四位夥伴在跑道交棒')+'<p>RIN 伸出手，接穩了你交出的棒子。比賽結束後，她在跑道旁等你。</p>'+box('RIN',line);
}
