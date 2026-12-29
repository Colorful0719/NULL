export const texts=['明天早自習到操場練大隊接力，記得帶水壺！','可以幫我問 KAI，願不願意早點到，陪我練交棒嗎？','上次我掉棒，有人一直怪我。我好怕明天又被罵……這件事先別告訴別人，好嗎？'];
export const names=['練習通知','陪練請求','掉棒後的心事'];
export const recipients=['留在原對話','私訊 KAI','班群 · 28 人'];
export const modes=['複製文字','整頁截圖','轉傳原訊息'];
export function begin(){return {stage:'invite',asked:[],mode:0,selected:[0],to:2,notice:'',round:0,tries:0}}
export function sent(c){return c.mode===1?[0,1,2]:c.selected}
export function exposed(c){return c.to!==0&&(sent(c).includes(2)||(sent(c).includes(1)&&c.to===2))}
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
   (!c.practiced&&c.round===2&&x===6&&y===2);
}
export function move(c,a){
 const set=s=>{c.stage=s};
 const pick=(prefix)=>a.startsWith(prefix)&&/^[012]$/.test(a.slice(prefix.length));
 c.notice='';
 switch(c.stage){
 case 'invite':if(a==='read'){c.read=true;break}if(a!=='go')return false;set('hall');break;
 case 'walk':
  if(a==='track'){c.round=2;set('switch');loadWave(c);break}
  if(['kai','board','mio','rin'].includes(a)){c.walking=true;set(a==='rin'?'sideline':a);if(a==='kai')c.practiced=true;if(a==='board')c.laneMap=true;break}
  return false;
 case 'sideline':if(a==='reopen'){set('after');break}if(a!=='back')return false;set('walk');break;
 case 'hall':
  if(!['kai','board','rin','mio'].includes(a))return false;
  if(a==='rin'){set('compose');break}
  if(a==='kai')c.practiced=true;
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
  if(c.trust==='trusted'||c.trust==='repair')c.laneMap=true;
  if(c.round===2||c.walking){c.round=2;set('walk');break}
  set('switch');loadWave(c);break;
 case 'switch':{
  if(!c.runner)loadWave(c);
  const p=c.runner,w=waves(c)[c.round];
  if(a==='pause'){p.paused=!p.paused;break}
  if(p.paused)return false;
  if(a==='steady'){p.steady=!p.steady;break}
  if(a==='miss'){c.notice=c.round===2?'還沒接穩！等 RIN 伸手再試。':'訊號還沒同步，等亮起再傳。';break}
  if(a==='retry'){Object.assign(p,{x:0,y:2});break}
  if(a==='hint'){p.hint=true;c.notice=w.hint;break}
  const d={up:[0,-1],down:[0,1],left:[-1,0],right:[1,0]}[a];
  if(d){
    const x=p.x+d[0],y=p.y+d[1];
    if(x<0||x>8||y<0||y>4||hurdle(c,x,y)){c.notice=c.round===2?'換條跑道試試。':'訊號被擋住了，試試換一條路。';break}
    Object.assign(p,{x,y});break;
  }
  if(a!=='pass')return false;
  c.tries++;
  if(p.x!==8||p.y%2){c.notice=c.round===2?'跑到右側黃色格，再按交棒。':'移到右側收件端，再按傳送。';break}
  if(p.y!==2*w.target[p.leg]){c.notice='先停一下，還沒交出。'+w.hint;break}
  if(++p.leg<w.lines.length){Object.assign(p,{x:0,y:2,hint:false});c.notice='傳送成功！換下一則訊息。';break}
  if(++c.round===3){set('quiet');break}
  if(c.round===2){set('walk');c.walking=true;c.notice='';break}
  loadWave(c);c.notice='傳送成功！';break;
 }
 case 'quiet':if(a!=='reflect')return false;set('reflect');break;
 default:return false;
 }
 return true;
}
