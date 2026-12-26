import {FIELD,PACING} from '../final/NullBossField.js?v=task10e2b';
import {FRAGMENT_ASSETS} from '../final/NullBossSemantics.js?v=task10e2b';
import {EmotionSystem} from '../systems/EmotionSystem.js';

const PHASES=[['FRAGMENT','單一資訊'],['CONNECTION','資訊連結'],['PROFILE','輪廓形成']];
const TYPE_LABELS={PHOTO:'照片',TIME:'時間',LOCATION:'位置',TAG:'標註',AUDIENCE:'分享範圍',SOCIAL_CONNECTION:'人際連結',BACKGROUND_CLUE:'背景線索',MESSAGE:'訊息'};
// Keep every existing line, but display only one short utterance at a time.
export function narrativePages(lines){
  return (lines??[]).flatMap(line=>String(line).split('\n').reduce((pages,part)=>{
    if(!part)return pages;
    if(part.endsWith('：'))pages.push(part);
    else if(pages.at(-1)?.endsWith('：'))pages[pages.length-1]+=part;
    else pages.push(part);
    return pages;
  },[]));
}

export class NullBossView {
  constructor(root){
    this.root=root;this.screen=document.createElement('section');this.screen.id='null-boss-screen';this.screen.className='null-boss-screen';this.screen.hidden=true;this.screen.setAttribute('aria-label','資料輪廓 · 資料場');
    this.screen.innerHTML=`<header class="null-boss-top"><div class="null-encounter-label">CH2 / DATA PROFILE<span>分開的資訊，逐漸連成輪廓</span></div><ol class="null-phase-track" aria-label="戰鬥階段">${PHASES.map(([name,label],i)=>`<li data-stage="${i+1}"><span>PHASE ${i+1}</span><strong>${name}</strong><small>${label}</small></li>`).join('')}</ol></header>
      <div class="null-battle-stage"><section class="null-boss-header" aria-label="Boss 狀態"><div class="null-boss-identity"><p>FINAL BOSS</p><h1>資料輪廓</h1></div><div class="null-boss-visual"><svg class="null-profile-network" viewBox="0 0 300 360" aria-hidden="true"></svg><img class="null-boss-presence-art" src="assets/characters/null/NULL-DATA-SELF-FINAL.png" alt="不完整的資料輪廓" decoding="async"></div><div class="null-profile-status"><p class="null-boss-stability">輪廓穩定度</p><meter class="null-stability-meter" min="0" max="150" value="80" aria-label="輪廓穩定度"></meter><small>資訊與連結形成的完整程度</small></div></section>
      <section class="null-field-area" aria-label="DATA FIELD"><div class="null-field-heading"><strong>DATA FIELD</strong><span class="null-turn-label" role="status"></span><span class="null-boss-phase"></span></div><div class="null-field-slot"><div class="null-data-field" role="img" aria-label="資料場：移動光點，穿過流動的資訊"><svg class="null-data-network" viewBox="0 0 640 300" preserveAspectRatio="none"></svg><div class="null-connection-objective"></div><div class="null-data-traces"></div><div class="null-data-objects"></div><span class="null-player-node" aria-label="PLAYER 光點"></span><span class="null-contact-light" aria-hidden="true"></span></div></div><div class="null-field-guide"><p class="null-node-hint" role="status"></p><div class="null-semantic-key"><span>━ 已明示</span><span>┄ 可能連結</span><span>· · 尚未確定</span></div></div></section></div>
      <section class="null-boss-copy" aria-label="戰鬥對話與回饋"><span class="null-dialogue-label">資料回聲</span><p class="null-boss-response" aria-live="polite"></p><span class="null-message-page"></span></section>
      <footer class="null-boss-footer"><section class="null-player-status" aria-label="PLAYER 狀態"><strong><i></i> PLAYER</strong><span class="null-current-emotion"></span><div class="null-emotion-triangle" aria-label="情緒三角：衝動、克制、覺察"><span data-emotion="IMPULSE">衝動</span><span data-emotion="RESTRAINT">克制</span><span data-emotion="AWARENESS">覺察</span></div></section><section class="null-player-actions" aria-label="玩家行動"><span class="null-action-label">玩家行動</span><div><button class="null-boss-interact" type="button" hidden>中斷連結（E）</button><button class="null-link" type="button" hidden>拆線 Q</button><button class="null-boss-continue" type="button">繼續</button></div><p class="null-boss-instructions"></p></section><div class="null-boss-directions" role="group" aria-label="資料場方向控制"></div></footer>`;
    const directions=[['左上',-1,-1,'↖'],['上',0,-1,'↑'],['右上',1,-1,'↗'],['左',-1,0,'←'],['右',1,0,'→'],['左下',-1,1,'↙'],['下',0,1,'↓'],['右下',1,1,'↘']];
    const controls=this.screen.querySelector('.null-boss-directions');
    for(const [name,x,y,arrow]of directions){const button=document.createElement('button');button.type='button';button.textContent=arrow;button.dataset.dx=x;button.dataset.dy=y;button.setAttribute('aria-label',`光點向${name}`);controls.append(button);}
    root.append(this.screen);this.interact=this.screen.querySelector('.null-boss-interact');this.objective=this.screen.querySelector('.null-connection-objective');this.field=this.screen.querySelector('.null-data-field');this.node=this.screen.querySelector('.null-player-node');this.objects=this.screen.querySelector('.null-data-objects');this.network=this.screen.querySelector('.null-data-network');this.traces=this.screen.querySelector('.null-data-traces');this.action=this.screen.querySelector('.null-boss-continue');this.link=this.screen.querySelector('.null-link');
  }
  linkCount(n,storm){
    const label=storm?'穿越風暴':n?'拆線 Q · '+n:'線索已拆解';
    if(this.link.textContent!==label)this.link.textContent=label;
    this.link.disabled=!n||storm;
  }
  chooseLink(cards,finish){
    const panel=document.createElement('dialog');
    panel.className='link-lab';panel.setAttribute('aria-label','資料連結');
    const button=(label,fn)=>{
      const b=document.createElement('button');b.type='button';b.textContent=label;b.onclick=fn;panel.append(b);
    };
    function show(card){
      panel.replaceChildren();
      const h=document.createElement('h2'),p=document.createElement('p');
      h.textContent=card?.name??'先拆哪一條連結？';
      p.textContent=card?.hint??'資料場已暫停。選一條線索，判斷它能說明什麼。拆對會清空障礙、縮短本階段。';
      p.setAttribute('role','status');panel.append(h,p);
      if(card){
        card.answers.forEach((label,i)=>button(label,()=>{
          if(i===card.correct)panel.close(card.id);
          else p.textContent=card.hint+'　再想想，誰能看到？這條線索足以確定嗎？';
        }));
        button('換一條線索',()=>show());
      }else cards.forEach(c=>button(c.name,()=>show(c)));
      button('回資料場',()=>panel.close(''));
      if(panel.open)panel.querySelector('button').focus();
    }
    panel.onclose=()=>{panel.remove();finish(panel.returnValue)};
    show();this.screen.append(panel);panel.showModal();
  }
  open(background){this.screen.style.setProperty('--null-world',`url("${new URL(background,document.baseURI).href}")`);this.screen.hidden=false;}
  phase(phase,round,model=null){
    this.narrativeQueue=[];this.reactionQueue=[];this.messageUntil=0;this.profileKey=null;
    this.screen.dataset.phase=phase;this.screen.dataset.round=round;this.screen.classList.remove('is-collapsed','is-collapsing');this.network.classList.remove('is-collapsing');this.interact.hidden=phase!=='DODGE'||round!==3;this.screen.querySelector('.null-boss-phase').textContent=phase==='DODGE'?'資料流動中':phase==='COMPLETE'?'片刻安靜':`第 ${round} 段`;
    this.screen.querySelector('.null-boss-response').textContent=phase==='COMPLETE'?'光點慢慢停了下來。那個輪廓仍在前方。':phase==='DODGE'?'避開碎片，按「拆線」判讀線索可加快進度。':round===1?'資訊在輪廓周圍流動，間隙時而出現。':'流動的方向，開始有些不同。';
    this.screen.querySelector('.null-boss-instructions').textContent=this.root.dataset.touchCapable==='true'?'按住方向按鈕移動，也可以使用斜向按鈕。':'方向鍵或 WASD 移動；同時按兩個方向可斜向移動。';
    this.action.hidden=phase==='DODGE'||phase==='COLLAPSE';this.action.textContent=phase==='COMPLETE'?'回到資料世界':'繼續';this.screen.classList.remove('is-narrative-paused');
    this.screen.querySelectorAll('.null-boss-directions button').forEach(b=>b.disabled=phase!=='DODGE');
    this.objects.replaceChildren();this.network.replaceChildren();this.traces.replaceChildren();this.field.classList.remove('has-contact');if(model)this.render(model);
    this.updateTurn(phase);this.screen.querySelector('.null-message-page').textContent='';
  }
  playerStatus(emotion){
    this.screen.querySelector('.null-current-emotion').textContent=`目前情緒 · ${EmotionSystem.label(emotion)}`;
    this.screen.querySelectorAll('[data-emotion]').forEach(el=>el.classList.toggle('is-current',el.dataset.emotion===emotion));
  }
  updateTurn(phase){
    this.screen.querySelector('.null-turn-label').textContent=phase==='DODGE'?'DATA FIELD / BOSS TURN':phase==='PLAYER'?'PLAYER TURN':'連結鬆開';
    this.screen.querySelector('.null-action-label').textContent=phase==='DODGE'?'移動避讓 · 等待下一次行動':phase==='PLAYER'?'玩家行動 · 準備好後繼續':'玩家行動';
    this.action.disabled=phase==='DODGE'||phase==='COLLAPSE';
    this.link.hidden=phase!=='DODGE';
    this.screen.querySelectorAll('[data-stage]').forEach(el=>{
      const round=Number(this.screen.dataset.round),stage=Number(el.dataset.stage);
      el.classList.toggle('is-current',round===stage);el.classList.toggle('is-complete',stage<round);
      if(round===stage)el.setAttribute('aria-current','step');else el.removeAttribute('aria-current');
    });
  }
  renderProfile(model){
    const meter=this.screen.querySelector('.null-stability-meter');meter.max=model.profileMaxStability||1;meter.value=model.profileStability;
    const overlay=this.screen.querySelector('.null-profile-network');
    const key=`${model.round}:${model.resolvedNodes.length}`;
    // The abstract outline is presentation only; edges below are canonical plan pairs.
    const formation=model.round===3?Math.min(1,.25+model.time/16):1;
    overlay.style.setProperty('--profile-coherence',String(Math.max(.12,formation*model.profileStability/(model.profileMaxStability||1))));
    if(this.profileKey===key)return;this.profileKey=key;overlay.replaceChildren();
    const items=(model.plan[model.round===1?'round1':'round2']??[]).slice(0,8);
    const positions=[[45,66],[245,78],[30,166],[270,184],[44,278],[243,282],[95,330],[208,335]];
    const points=new Map(items.map((item,i)=>[item.id,positions[i]]));
    const svg=(name,attrs)=>{const el=document.createElementNS('http://www.w3.org/2000/svg',name);for(const[k,v]of Object.entries(attrs))el.setAttribute(k,v);return el;};
    if(model.round===3){const outline=svg('path',{d:'M124 77 Q124 43 150 43 Q178 43 178 77 Q178 104 150 107 Q124 104 124 77 M137 108 L134 127 L93 146 L78 215 L104 223 L112 179 L109 275 L130 278 L143 219 L151 219 L166 278 L188 275 L186 179 L200 223 L224 215 L207 146 L169 127 L166 108',class:'null-profile-outline'});overlay.append(outline);}
    if(model.round>1)for(const pair of model.plan.connections??model.plan.pairs??[]){const a=points.get(pair.fromId),b=points.get(pair.toId);if(!a||!b)continue;overlay.append(svg('line',{x1:a[0],y1:a[1],x2:b[0],y2:b[1],class:`connection-${pair.state.toLowerCase()}`}));}
    items.forEach((item,i)=>{const[x,y]=positions[i];const image=svg('image',{href:FRAGMENT_ASSETS[item.type],x:x-17,y:y-17,width:34,height:34,class:`state-${item.state.toLowerCase()}`});overlay.append(image);});
  }
  render(model){
    this.renderProfile(model);
    this.renderReaction(model.clock);
    this.node.style.left=`${model.player.x/FIELD.width*100}%`;this.node.style.top=`${model.player.y/FIELD.height*100}%`;
    this.screen.querySelector('.null-boss-stability').textContent=`輪廓穩定度　${Math.ceil(model.profileStability??0)}／${model.profileMaxStability??0}`;
    this.objects.replaceChildren(...model.objects.map(o=>{const el=document.createElement('img');el.className=`null-data-shard is-${o.semantic.toLowerCase().replaceAll('_','-')} state-${String(o.state??'UNRESOLVED').toLowerCase()}`;el.src=FRAGMENT_ASSETS[o.semantic];el.alt=o.state==='UNRESOLVED'?'尚未形成的資訊':'資訊碎片';el.style.left=`${o.x/FIELD.width*100}%`;el.style.top=`${o.y/FIELD.height*100}%`;if(o.warningUntil>model.clock)el.classList.add('is-preview');return el;}));
    this.network.replaceChildren(...model.network.flatMap(n=>{if(!n.a||!n.b)return[];const line=document.createElementNS('http://www.w3.org/2000/svg','line');line.setAttribute('x1',n.a.x);line.setAttribute('y1',n.a.y);line.setAttribute('x2',n.b.x);line.setAttribute('y2',n.b.y);line.setAttribute('class',`connection-${String(n.state??'UNRESOLVED').toLowerCase()} ${n.active?'is-active':'is-preview'}`);const node=document.createElementNS('http://www.w3.org/2000/svg','circle');node.setAttribute('cx',(n.a.x+n.b.x)/2);node.setAttribute('cy',(n.a.y+n.b.y)/2);node.setAttribute('r','3');node.setAttribute('class',`connection-node-${String(n.state??'UNRESOLVED').toLowerCase()}`);const ends=[['fromType',n.a],['toType',n.b]].map(([key,p])=>{const image=document.createElementNS('http://www.w3.org/2000/svg','image');image.setAttribute('href',FRAGMENT_ASSETS[n[key]]);image.setAttribute('x',p.x-14);image.setAttribute('y',p.y-14);image.setAttribute('width',28);image.setAttribute('height',28);image.setAttribute('opacity',n.state==='UNRESOLVED'?'.4':n.state==='CONTEXTUAL'?'.7':'1');const title=document.createElementNS('http://www.w3.org/2000/svg','title');title.textContent=n.state==='EXPLICIT'?'已明示的資訊連結':n.state==='CONTEXTUAL'?'可能的線索連結':'尚未確定的連結';image.append(title);return image;});return[line,node,...ends];}));
    this.traces.replaceChildren(...model.traces.map(t=>{const el=document.createElement('i');el.style.left=`${t.x/FIELD.width*100}%`;el.style.top=`${t.y/FIELD.height*100}%`;return el;}));
    this.field.classList.toggle('has-contact',model.feedbackUntil>model.clock);
    const names={1:'單一資訊',2:'資訊連結',3:'輪廓形成'};
    this.screen.dataset.storm=String(model.storm);
    this.screen.querySelector('.null-boss-phase').textContent=model.storm?'資料風暴 · '+Math.ceil(PACING.storm-model.stormTime)+' 秒':names[model.round]+' · '+Math.max(0,Math.ceil(model.duration-model.time))+' 秒';
    this.objective.replaceChildren();
    if(model.node){const marker=document.createElement('span');marker.className=`null-connection-node state-${model.node.state.toLowerCase()}`;marker.textContent=String(model.node.id);marker.setAttribute('aria-label',model.node.state==='EXPLICIT'?'已明示連結節點':model.node.state==='CONTEXTUAL'?'可能連結節點':'尚未確定的連結節點');marker.style.left=model.node.x/FIELD.width*100+'%';marker.style.top=model.node.y/FIELD.height*100+'%';this.objective.append(marker);}
    if(model.breakEffect?.until>model.clock){const effect=document.createElement('span');effect.className='null-node-break';effect.style.left=model.breakEffect.x/FIELD.width*100+'%';effect.style.top=model.breakEffect.y/FIELD.height*100+'%';effect.textContent='連結已中斷';this.objective.append(effect);}
    this.interact.disabled=!model.inNodeRange;this.interact.hidden=model.round!==3||model.storm||this.screen.dataset.phase!=='DODGE';
    this.screen.querySelector('.null-node-hint').textContent=model.round===3?'中斷 '+model.resolvedNodes.length+'／3 · '+(model.storm?'穿過最後的資料風暴':model.resolvedNodes.length===3?'避讓，等待資料風暴':model.node?(model.inNodeRange?'按 E 或「中斷連結」':'靠近編號節點，再中斷連結'):'避讓，等待連結節點出現'):model.round===2?'連線預告 1 秒後啟動；避開線與碎片。':`辨識${TYPE_LABELS[model.objects.at(-1)?.semantic]??'資訊'}碎片 · 移動穿過間隙`;
  }
  showNarrative(lines,event,page=0){
    this.screen.dataset.narrativeEvent=event??'';this.screen.classList.add('is-narrative-paused');
    this.narrativeQueue=narrativePages(lines);this.narrativeIndex=Math.max(0,Math.min(this.narrativeQueue.length-1,Math.floor(Number(page)||0)));this.renderNarrativePage();
    this.screen.querySelector('.null-boss-instructions').textContent='讀完後按「繼續」，資料流動會接著開始。';this.action.hidden=false;this.action.textContent='繼續';
    this.screen.querySelectorAll('.null-boss-directions button').forEach(button=>{button.disabled=true;});
  }
  renderNarrativePage(){
    this.screen.querySelector('.null-boss-response').textContent=this.narrativeQueue[this.narrativeIndex]??'';
    this.screen.querySelector('.null-message-page').textContent=`${this.narrativeIndex+1} / ${this.narrativeQueue.length}`;
  }
  advanceNarrative(){
    if(this.narrativeIndex+1>=this.narrativeQueue.length)return false;
    this.narrativeIndex++;this.renderNarrativePage();return true;
  }
  showReaction(lines,event){
    if(!lines?.length)return;this.screen.dataset.narrativeEvent=event??'';
    this.reactionQueue??=[];this.reactionQueue.push(...narrativePages(lines));
    if(event==='node_break'||event==='data_storm'){this.screen.querySelector('.null-boss-response').textContent=this.reactionQueue.pop();this.messageUntil=(this.lastClock??0)+3.5;}
  }
  renderReaction(clock){
    this.lastClock=clock;
    if(this.screen.dataset.phase!=='DODGE'||clock<this.messageUntil||!this.reactionQueue?.length)return;
    this.screen.querySelector('.null-boss-response').textContent=this.reactionQueue.shift();this.messageUntil=clock+3.5;
  }
  beginCollapse(model){
    this.updateTurn('COLLAPSE');
    this.screen.dataset.phase='COLLAPSE';this.screen.querySelector('.null-node-hint').textContent='';
    this.screen.classList.add('is-collapsing');
    this.screen.querySelector('.null-boss-phase').textContent='連結正在鬆開';
    this.screen.querySelector('.null-boss-response').textContent='連結……斷開了。';
    this.screen.querySelector('.null-boss-instructions').textContent='資訊碎片仍留在資料世界。';
    this.link.hidden=true;this.action.hidden=true;this.interact.hidden=true;this.objective.replaceChildren();
    this.screen.querySelectorAll('.null-boss-directions button').forEach(button=>{button.disabled=true;});
    this.screen.querySelector('.null-boss-stability').textContent=`輪廓穩定度　0／${model?.profileMaxStability??0}`;
    this.screen.querySelector('.null-stability-meter').value=0;
    this.objects.querySelectorAll('img').forEach((node,index)=>{node.style.setProperty('--collapse-delay',`${index*70}ms`);node.classList.add('is-collapsing');});
    this.network.classList.add('is-collapsing');
  }
  completeCollapse(){
    this.updateTurn('COMPLETE');
    this.screen.classList.remove('is-collapsing');
    this.screen.classList.add('is-collapsed');
    this.screen.dataset.phase='COMPLETE';this.screen.querySelector('.null-node-hint').textContent='';
    this.screen.querySelector('.null-boss-phase').textContent='片刻安靜';
    this.screen.querySelector('.null-boss-response').textContent='碎片分開了，但仍留在資料之中。';
    this.screen.querySelector('.null-boss-instructions').textContent='準備好後返回資料世界。';
    this.action.hidden=false;
    this.action.textContent='回到資料世界';
  }
  close(){this.screen.hidden=true;this.objects.replaceChildren();this.network.replaceChildren();this.traces.replaceChildren();}
}
