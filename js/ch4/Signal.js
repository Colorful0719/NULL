export const texts=['明天早自習到操場練大隊接力，記得帶水壺！','可以幫我問 KAI，願不願意早點到，陪我練交棒嗎？','上次我掉棒，有人一直怪我。我好怕明天又被罵……這件事先別告訴別人，好嗎？'];
export const names=['練習通知','陪練請求','掉棒後的心事'];
export const recipients=['留在原對話','私訊 KAI','班群 · 28 人'];
export const modes=['複製文字','整頁截圖','轉傳原訊息'];
export function begin(){return {stage:'invite',asked:[],mode:0,selected:[0],to:2,notice:'',round:0,tries:0}}
export function sent(c){return c.mode===1?[0,1,2]:c.selected}
export function exposed(c){return c.to!==0&&(sent(c).includes(2)||(sent(c).includes(1)&&c.to===2))}
export function result(c){
 if(!c.to)return 'RIN 保留原本的私訊，MIO 另外發了練習通知。';
 const where=recipients[c.to];
 if(c.withdrawn)return where+'的訊息已收回。'+(c.copied?(c.removed?(c.to===1?'KAI 已回覆刪除副本。':'KAI 回覆已刪除副本，其他人的裝置仍無法確認。'):'KAI 先前存的副本仍在。'):'對方可能已讀過內容。');
 return where+'仍有這份訊息。'+(c.removed?'KAI 已刪除另存的副本。':c.copied?'KAI 還留著一份副本。':'');
}
export function waves(c){
 const changed=c.to===2&&sent(c).includes(2);
 return [
 {title:'第一棒 · 誰先收到？',story:'回到最初的兩人私訊。通知是 MIO 打的，陪練請求是 RIN 回覆的。兩句各自先傳給誰？',lines:['MIO 的練習通知','RIN 的陪練請求'],ports:['班群','MIO','RIN'],target:[2,1],hint:'KAI 是後來想找的人。先看看 RIN 當時正和誰聊天。'},
 {title:'第二棒 · 分開傳遞',story:'全班在等練習時間。RIN 說：「只請 KAI 陪我練交棒。掉棒被怪的事，我只跟 MIO 說。」',lines:names,ports:['留在原對話','KAI','班群'],target:[2,1,0],hint:'同意找人陪練，也同意說出害怕的原因嗎？分開看兩句話。'},
 {title:'最後一棒 · 誰還有副本？',story:(changed?'回看班群收到心事的那一刻。':'模擬另一條路線。')+'班群收到心事，KAI 另存一份。RIN 現在希望兩份都移除，還想知道有誰看過。',lines:['班群原貼文','KAI 裝置的副本','別人是否已讀'],ports:['請 KAI 刪除','無法保證沒看過','向群組收回'],target:[2,0,1],hint:'看清楚每一份在哪裡。收回不能抹掉別人已經看過的內容。'}
 ];
}
function loadWave(c){
 const w=waves(c)[c.round];
 c.routes=w.target.map((v,i)=>(v+1+(i+c.round)%2)%3);
 c.fixed=w.lines.map(()=>false);
}
export function move(c,a){
 const set=s=>{c.stage=s};
 const pick=(prefix)=>a.startsWith(prefix)&&/^[012]$/.test(a.slice(prefix.length));
 c.notice='';
 switch(c.stage){
 case 'invite':if(a!=='go')return false;set('hall');break;
 case 'hall':
  if(!['kai','board','rin','mio'].includes(a))return false;
  if(a==='rin'){set('compose');break}
  if(a==='mio'&&!c.asked.includes('mio'))c.asked.push('mio');
  set(a);break;
 case 'kai':case 'board':case 'mio':if(a!=='back')return false;set('hall');break;
 case 'compose':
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
  if(a==='withdraw'&&c.to&&!c.withdrawn){c.withdrawn=true;c.notice='原貼文已收回。先前看過的人仍可能記得。';break}
  if(a==='remove'&&c.copied&&!c.removed){c.removed=true;c.notice='KAI：我刪掉另存的那一份了。';break}
  if(a==='talk'&&!c.talked){c.talked=true;c.notice=exposed(c)?c.withdrawn && c.removed?'RIN：謝謝你處理兩份訊息。下次先問我吧。':c.withdrawn?'RIN：還能請 KAI 刪除他存的那份嗎？':c.removed?'RIN：還能把原訊息收回嗎？':'RIN：能幫忙收回，也請存過的人刪除嗎？':'MIO：下次要換收件人，再問我們一次。';break}
  if(a!=='boss')return false;
  set('switch');loadWave(c);break;
 case 'switch':{
  const w=waves(c)[c.round];
  if(pick('wire')&&+a.at(-1)<w.lines.length){
   const i=+a.at(-1);if(c.fixed[i]&&c.routes[i]===waves(c)[c.round].target[i])return false;
   c.routes[i]=(c.routes[i]+1)%3;break;
  }
  if(a!=='check')return false;
  c.tries++;c.fixed=c.routes.map((x,i)=>x===w.target[i]);
  if(!c.fixed.every(Boolean)){c.notice='亮起的線已鎖定。'+w.hint;break}
  if(++c.round===3){set('quiet');break}
  loadWave(c);c.notice='訊號穩定，下一段連線浮現了。';break;
 }
 case 'quiet':if(a!=='reflect')return false;set('reflect');break;
 default:return false;
 }
 return true;
}
