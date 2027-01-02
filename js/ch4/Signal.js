export const texts=['明天早自習到操場練大隊接力，記得帶水壺！','可以幫我問 KAI，願不願意早點到，陪我練交棒嗎？','上次我掉棒，有人一直怪我。我好怕明天又被罵……這件事先別告訴別人，好嗎？'];
export const names=['練習通知','陪練請求','掉棒後的心事'];
export const recipients=['留在原對話','私訊 KAI','班群 · 28 人'];
export const modes=['複製文字','整頁截圖','轉傳原訊息'];
export function begin(){return {stage:'invite',asked:[],mode:0,selected:[0],to:2,notice:'',round:0,tries:0}}
export function teamStart(){return {...begin(),team:{},faults:0}}
export function sent(c){return c.mode===1?[0,1,2]:c.selected}
export function exposed(c){return c.to!==0&&(sent(c).includes(2)||(sent(c).includes(1)&&c.to===2))}
export function retaining(c){
 return c.stage==='switch'&&c.round===1&&c.runner?.x===8&&c.runner.y===0;
}
export function consent(c){
 if(!c.to)return '未轉傳私訊，由 MIO 另發公告。';
 return sent(c).map(i=>{
  const who=i?'rin':'mio';
  const valid=i===0||i===1&&c.to===1;
  const status=!c.asked.includes(who)?'未先詢問，未取得同意':!valid?'已詢問，但超出同意範圍':'已取得有效同意';
  return names[i]+' · '+status+(i===2?'（只限原對話）':i===1?'（只限 KAI）':'');
 }).join('／');
}
export function result(c){
 if(!c.to)return 'RIN 保留原本的私訊，MIO 另外發了練習通知。';
 const where=recipients[c.to];
 const post=c.withdrawn?'原訊息已收回，對方可能已讀。':'仍可看到訊息。';
 const known=c.copied?(c.removed?'KAI 已回覆刪除另存的副本。':'KAI 仍有一份副本。'):'';
 return where+' · '+post+known+(c.contacted?(c.to===2?'已請全班刪除。':'已請 KAI 刪除。'):'')+'其他截圖或轉存仍無法確認。';
}
export function waves(c){
 if(c.team)return [
 {lines:['RIN 的陪練邀請'],ports:['留在原對話','KAI','班群'],target:[1],hint:'RIN 只想約 KAI，別附上原因。',story:'RIN：請把陪練時間私下交給 KAI。我想自己跟他說其他的事。'},
 null,
 {title:'大隊接力',lines:['起跑','過彎','衝刺'],ports:['MIO','RIN','KAI'],target:[2,0,1],hint:'先換道繞過障礙，再靠近隊友。'}
 ];

 return [
 {title:'第一棒 · 誰先收到？',story:'回到最初的兩人私訊。通知是 MIO 打的，陪練請求是 RIN 回覆的。兩句各自先傳給誰？',lines:['MIO 的練習通知','RIN 的陪練請求'],ports:['班群','MIO','RIN'],target:[2,1],hint:'KAI 是後來想找的人。先看看 RIN 當時正和誰聊天。'},
 {title:'第二棒 · 分開傳遞',story:'全班在等練習時間。RIN 說：「只請 KAI 陪我練交棒。掉棒被怪的事，我只跟 MIO 說。」',lines:names,ports:['留在原對話','KAI','班群'],target:[2,1,0],hint:'同意找人陪練，也同意說出害怕的原因嗎？分開看兩句話。'},
 {title:'最後一棒 · 大隊接力',story:'哨音響了！避開欄架，跑進黃色交棒區。等 RIN 伸手，再把棒子交給她。',lines:['接力棒'],ports:['MIO','RIN','KAI'],target:[1],hint:'看清楚隊友，RIN 在中間揮手。'}
 ];
}
function loadWave(c){
 c.runner={x:0,y:2,leg:0,steady:!!c.runner?.steady};delete c.routes;delete c.fixed;
}
export function hurdle(c,x,y){
 const leg=c.runner?.leg||0;
 return x===3&&y===2||x===5&&y===(c.round===1?0:3)||
   (leg===1&&x===2&&y===1)||(leg===2&&x===4&&y===4)||
   (!c.team?.train&&!c.practiced&&c.round===2&&x===6&&y===2);
}
export function move(c,a){
 const set=s=>{c.stage=s};
 const pick=(prefix)=>a.startsWith(prefix)&&/^[012]$/.test(a.slice(prefix.length));
 c.notice='';
 if(c.team&&({kai:'train',mio:'mark',sideline:'pace'})[c.stage]===a){
   if(a==='mark'&&!c.laneMap)return false;
   c.team[a]=true;
   c.notice={train:'KAI 收好了內側欄架，中線後段的欄架已搬走，前段仍要換道。',mark:'MIO 貼好了色帶，接棒人旁會出現箭頭。',pace:'RIN：一、二、伸手！我會多等你一拍。'}[a];return true;
 }
 switch(c.stage){
 case 'invite':if(a==='read'){c.read=true;break}if(a!=='go')return false;set('hall');break;
 case 'breakSim':if(a==='hallPause'){c.simPaused=true;set('walk');break}if(a==='restartSim'){c.tasks=0;loadWave(c);set('switch');break}if(a!=='resumeSim')return false;set('switch');break;
 case 'doneSim':if(a!=='returnHall')return false;c.walking=true;set('walk');break;
 case 'walk':
  if(c.simPaused&&(a==='track'||a==='rin')){delete c.simPaused;set('breakSim');break}
  if(a==='track'){c.round=2;set('switch');loadWave(c);break}
  if(['kai','board','mio','rin'].includes(a)){c.walking=true;set(a==='rin'?'sideline':a);if(a==='kai'&&!c.team)c.practiced=true;if(a==='board')c.laneMap=true;break}
  return false;
 case 'sideline':if(a==='reopen'){set('after');break}if(a!=='back')return false;set('walk');break;
 case 'hall':
  if(!['kai','board','rin','mio'].includes(a))return false;
  if(a==='rin'){set('compose');break}
  if(a==='kai'&&!c.team)c.practiced=true;
  if(a==='board')c.laneMap=true;
  if(a==='mio'){c.mioGuide=true;if(!c.asked.includes('mio'))c.asked.push('mio')}
  set(a);break;
 case 'kai':case 'board':case 'mio':if(a!=='back')return false;set(c.walking?'walk':'hall');break;
 case 'compose':
  if(pick('hold')){c.selected=[Number(a.at(-1))];c.mode=2;c.notice='已選這則訊息，請確認收件人再預覽。';break}
  if(['rin','mio'].includes(a)){
   if(!c.asked.includes(a))c.asked.push(a);
   c.notice=a==='rin'?'RIN：陪練那句只給 KAI。被責怪的事，連 KAI 也先不要說。':'MIO：時間和水壺可以提醒全班。RIN 的話要問她。';break
  }
  if(pick('mode')){c.mode=+a.at(-1);break}
  if(pick('to')){c.to=+a.at(-1);break}
  if(pick('msg')&&c.mode===1){c.notice='整頁截圖無法只挑一句。改用複製文字或轉傳原訊息試試看。';break}
  if(pick('msg')&&c.mode!==1){
   const i=+a.at(-1);
   c.selected=c.selected.includes(i)?c.selected.filter(n=>n!==i):[...c.selected,i].sort();
   break;
  }
  if(a!=='preview')return false;
  if(c.to&&!sent(c).length){c.notice='先選一段訊息，或選留在原對話。';break}
  set('preview');break;
 case 'preview':
  if(a==='edit'){set('compose');break}
  if(a!=='send')return false;
  c.copied=exposed(c);
  c.unasked=c.to?['mio','rin'].filter(k=>!c.asked.includes(k)&&(k==='mio'?sent(c).includes(0):sent(c).some(i=>i!==0))):[];
  set('after');break;
 case 'after':
  if(a==='contact'&&c.to&&!c.contacted){c.contacted=true;c.notice=c.to===1?'已請 KAI 刪除，無法確認是否還有其他副本。':'已在班群請大家刪除副本，無法確認每台裝置。';break}
  if(a==='withdraw'&&c.to&&!c.withdrawn){c.withdrawn=true;c.notice='原貼文已收回。先前看過的人仍可能記得。';break}
  if(a==='remove'&&c.copied&&!c.removed){c.removed=true;c.notice='KAI：我刪掉另存的那一份了。';break}
  if(a==='talk'&&!c.talked){c.talked=true;c.notice=exposed(c)?c.withdrawn && c.removed?'RIN：謝謝你處理兩份訊息。下次先問我吧。':c.withdrawn?'RIN：還能請 KAI 刪除他存的那份嗎？':c.removed?'RIN：還能把原訊息收回嗎？':'RIN：能幫忙收回，也請存過的人刪除嗎？':'MIO：下次要換收件人，再問我們一次。';break}
  if(a!=='boss')return false;
  c.trust=c.copied?(c.withdrawn&&c.removed&&c.talked?'repair':'hurt'):c.unasked?.length?'unsure':'trusted';
  if(c.trust==='trusted'||c.trust==='repair'){if(c.team)c.assist=true;else c.laneMap=true}
  if(c.round===2||c.walking){c.round=2;set('walk');break}
  set('switch');loadWave(c);break;
 case 'switch':{
  if(!c.runner)loadWave(c);
  const p=c.runner,w=waves(c)[c.round];
  if(c.team&&c.round===0){
    if(a==='exitSim'){set('breakSim');break}
    if(!c.tasks){if(a!=='announce')return false;c.tasks=1;break}
    if(c.tasks===2){if(a!=='keep')return false;c.tasks=3;c.round=2;set('doneSim');break}
  }
  if(a==='pause'){p.paused=!p.paused;break}
  if(p.paused)return false;
  if(a==='steady'){p.steady=!p.steady;break}
  if(a==='miss'){if(c.team&&c.round===2)c.faults++;c.notice=c.round===2?'還沒接穩！等隊友伸手再試。':retaining(c)?'等亮起後按保留，訊息會留在原對話。':'訊號還沒同步，等亮起再傳。';break}
  if(a==='retry'){Object.assign(p,{x:0,y:2});break}
  if(a==='hint'){p.hint=true;c.notice=w.hint;break}
  if(a==='dash'&&c.team&&c.round===2){
    if(p.x===8||p.cool){c.notice='先用方向鍵調整步伐。';break}
    const end=Math.min(8,p.x+2);
    while(p.x<end){
      if(hurdle(c,p.x+1,p.y)){c.faults++;c.notice='前方有欄架，先換道再衝！';break}
      p.x++;
    }
    p.cool=true;break
  }
  const d={up:[0,-1],down:[0,1],left:[-1,0],right:[1,0]}[a];
  if(d){
    const x=p.x+d[0],y=p.y+d[1];
    if(x<0||x>8||y<0||y>4||hurdle(c,x,y)){if(c.team&&c.round===2&&hurdle(c,x,y))c.faults++;c.notice=c.round===2?(hurdle(c,x,y)?'碰到條紋欄架，先換道再跑。':'已到跑道邊界，往場內移動。'):'訊號被擋住了，試試換一條路。';break}
    p.cool=false;Object.assign(p,{x,y});break;
  }
  if(a!=='pass')return false;
  c.tries++;
  if(p.x!==8||p.y%2){c.notice=c.round===2?'跑到右側黃色格，再按交棒。':'移到右側收件端，再按傳送。';break}
  if(p.y!==2*w.target[p.leg]){c.notice=retaining(c)?'這則訊息另有指定對象。'+w.hint:'先停一下，還沒交出。'+w.hint;break}
  if(c.team&&c.round===0){c.tasks=2;break}
  if(++p.leg<w.lines.length){Object.assign(p,{x:0,y:2,hint:false,cool:false});c.notice=c.team?'交棒成功！接手下一棒。':'傳送成功！換下一則訊息。';break}
  if(++c.round===3){set('quiet');break}
  if(c.round===2){set('walk');c.walking=true;c.notice='';break}
  loadWave(c);c.notice='傳送成功！';break;
 }
 case 'quiet':
  if(c.legacy49&&!c.secured){
   if(a!=='final')return false;
   c.guard??=3;c.seals??=[];c.used??=[];c.jam??=c.legacy49.shared?2:c.legacy49.location?1:0;set('boss49');break
  }
  if(a!=='reflect')return false;set('reflect');break;
 case 'boss49':{
  if(a==='exitBoss'){set('quiet');break}
  if(a==='resetBoss'){c.guard=3;c.seals=[];c.used=[];c.shield49=false;c.guide49=false;c.jam=c.legacy49.shared?2:c.legacy49.location?1:0;break}
  if(!c.guard)return false;
  const slot=['cover','contain','revoke'].indexOf(a);
  const item={train:0,mark:1,pace:2}[a];
  if(a==='scan'){c.notice=['鏡頭正在拼合背景。','副本正往班群擴散。','過期權限仍在呼叫。'][c.jam];break}
  const use=Number.isInteger(item)&&c.team[item===0?'train':item===1?'mark':'pace']&&!c.used.includes(a);
  if(slot<0&&!use)return false;
  if(use||slot===c.jam){
   if(use){
    c.used.push(a);
    if(a==='pace')c.guard=Math.min(3,c.guard+1);
    if(a==='train')c.shield49=true;
    if(a==='mark')c.guide49=true;
   }
   c.seals.push(c.jam);
   c.notice=['KAI：遮掉背景，不能再拼出住處了！','MIO：我已聯絡持有者，仍可能有未知副本。','RIN：權限關閉了。先前留存的資料還要分開處理。'][c.jam];
   if(c.seals.length===3){c.secured=true;set('quiet');break}
  }else{
   if(c.shield49)c.shield49=false;else c.guard--;c.notice=['追蹤鏡從背景找到路牌。','複製蟲把截圖分到更多裝置。','回聲塔又送出一次請求。'][c.jam];
  }
  do{c.jam=(c.jam+1)%3}while(c.seals.includes(c.jam));
  break;
 }
 default:return false;
 }
 return true;
}
