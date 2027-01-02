// Loaded only by the isolated acceptance page. Never change the game's state directly.
const frame = document.querySelector('iframe')
const wait = ms => new Promise(resolve => setTimeout(resolve, ms))
const steps = [], errors = []
let w, d
const find = selector => d.querySelector(selector)
const state = () => JSON.parse(w.localStorage.getItem('nullPrivacyRpg.preview.chapter3.v1')).state
const flight = () => state().activeFlow.ch3
const signal = () => state().activeFlow.ch4
function check(condition, label) {
  if (!condition) throw Error(label)
  steps.push(label)
}
async function until(predicate, label) {
  for (let i=0;i<120;i++) {
    if (predicate()) return
    await wait(40)
  }
  throw Error('等待逾時 · '+label)
}
async function load(reload=false) {
  const loaded = new Promise(resolve => frame.onload = resolve)
  if (reload) w.location.reload()
  else frame.src='/chapter3.html'
  await loaded
  w=frame.contentWindow
  d=w.document
  w.addEventListener('error', e=>errors.push(e.message || e.target.outerHTML?.slice(0,220) || e.target.src || 'resource error'),true)
  w.addEventListener('unhandledrejection', e=>errors.push(String(e.reason)))
  const log=w.console.error.bind(w.console)
  w.console.error=(...args)=>{ errors.push(args.join(' ')); log(...args) }
  await until(()=>d.documentElement.dataset.gameReady==='true','遊戲啟動')
  if (reload) check(w.performance.getEntriesByType('navigation')[0].type==='reload','瀏覽器實際重新整理')
  click(reload?'[data-action=continue]':'[data-action=start]')
  await wait(350)
}
function click(selector) {
  const node=find(selector)
  if (!node || !node.getClientRects().length || node.disabled) throw Error('無法操作 '+selector)
  node.scrollIntoView({block:'nearest'})
  node.click()
}
async function keys(sequence) {
  for (const key of sequence) {
    for (const type of ['keydown','keyup']) {
      d.body.dispatchEvent(new w.KeyboardEvent(type,{key,code:key==='Enter'?key:'Key'+key.toUpperCase(),bubbles:true,cancelable:true}))
      await wait(64)
    }
  }
}
async function talk() {
  await until(()=>!find('#dialogue-scene').hidden,'對話開始')
  for(let i=0;i<40&&!find('#dialogue-scene').hidden;i++) await keys(['Enter'])
  check(find('#dialogue-scene').hidden,'完成對話')
  await wait(400)
}
const act=a=>click('[data-flight="'+a+'"]')
const ping=a=>click('[data-ping="'+a+'"]')
function pair(i,k) {click('[data-chip="'+i+'"]');click('[data-bin="'+k+'"]')}
async function campus(label) {
  const layer=find('#map-object-layer')
  const ground=find('#map-ground-layer')
  await ground.decode()
  check(layer.hidden && !layer.hasAttribute('src') && !ground.hidden && ground.naturalWidth>0,label)
}
async function route() {
  await load()
  await talk()
  await campus('第三章校園底圖已解碼，物件層沒有 src')
  await keys('w'.repeat(13)+'d'.repeat(8)+'e')
  await talk()
  check(flight().stage==='reward','穿越校園，與 MIO 交談進入星港')
  act('skip');act('manual');act('星礁')
  await keys('wd')
  act('deny')
  const before=JSON.stringify(flight())
  await load(true)
  check(before===JSON.stringify(flight()) && flight().round===1,'繼續遊戲恢復第二趟位置及選擇')
  await keys('dsdwdwd')
  check(flight().stage==='result' && !flight().rescues.length,'三趟配送，不救援仍可過關')
  act('keep');act('back');await wait(400)
  await campus('重整續玩返回校園，空物件層沒有 src')
  await keys('aaae');await talk()
  check(flight().stage==='archive','找到 RIN，進入資料室')
  await keys('wwaaaddddddaaaw')
  check(flight().stage==='files','蒐集三份資料並找到管理員')
  pair(2,1);pair(0,0);pair(1,2)
  act('off-book');act('league');act('finish')
  await until(()=>find('#flight-screen').dataset.stage==='proof','RELAY 完成解碼')
  pair(1,2)
  check(flight().stage==='proof' && flight().broken===0,'RELAY 錯配未拆線')
  pair(0,1);pair(2,2);pair(1,0)
  check(flight().stage==='clear' && flight().broken===3,'RELAY 正確配對拆除三線')
  act('leave');await talk()
  for(const field of d.querySelectorAll('#reflection-form fieldset')) field.querySelector('input').click()
  click('#reflection-submit');click('#reflection-complete')
  check(state().chapter==='CH3_COMPLETE' && find('#ch3-recap').textContent.includes('沒有收到成績'),'未參賽，確認聯賽站未收到成績')
  click('#ch4-start');ping('read');ping('go');await wait(450)
  await campus('第四章共用校園底圖正常，無空來源')
  await keys('w'.repeat(13)+'d'.repeat(4)+'we')
  check(signal().stage==='compose','第三章進入第四章，找到 RIN 並開啟 PING')
  ping('rin');ping('mio');ping('mode1');ping('preview')
  check(find('#signal-screen').textContent.includes('超出同意範圍'),'已詢問仍偵測越界')
  const alert=find('.scope46').getBoundingClientRect(),send=find('[data-ping="send"]').getBoundingClientRect()
  check(alert.top>=0&&alert.bottom<=send.top&&send.bottom<=w.innerHeight,'預覽警示完整顯示在送出鍵上方')
  ping('send');ping('withdraw');ping('remove');ping('contact');ping('talk')
  check(signal().withdrawn && signal().removed && signal().contacted && find('#signal-screen').textContent.includes('無法確認'),'收回、聯絡及剩餘副本警示')
  await wait(500)
  check(frame.clientWidth===d.documentElement.clientWidth && find('.ping44').getBoundingClientRect().right<=w.innerWidth,'手機外框未超出視窗')
  const ready=()=>until(()=>find('#signal-screen').dataset.stage==='switch','接力載入')
  ping('boss');await ready();check(signal().trust==='repair','完成修復並回應朋友');ping('announce');ping('exitSim');await load(true)
  check(signal().stage==='breakSim'&&signal().tasks===1,'退出後重整保留模擬進度')
  ping('resumeSim');await ready();ping('steady')
  for(const v of [1,2,0,1]){
    if(signal().tasks===2){ping('keep');check(find('[data-ping=returnHall]').textContent==='模擬完成，回到走廊','保留原對話與明確離場');ping('returnHall')}
    if(signal().stage==='walk'){
      await wait(450)
      await keys('saaaa'+'s'.repeat(11)+'e')
      await ready()
      check(!!find('.race-view')&&!find('.net45'),'回校園後走進真實跑道')
      ping('pause');await load(true);await ready()
      check(signal().runner.paused,'重新整理後跑道仍暫停')
      ping('pause');ping('steady')
    }
    await keys('sddddwdwdd'+(v===0?'w':v===2?'sss':'s')+'d')
    const sport=signal().round===2
    check(signal().runner.x===8&&signal().runner.y===2*v,'抵達正確終點')
    if(!sport){
      await wait(170)
      const a=find('.packet45').getBoundingClientRect(),b=find('.net45').getBoundingClientRect()
      check(a.top>=b.top&&a.bottom<=b.bottom&&a.left>=b.left&&a.right<=b.right,'收件端信封完整')
      check(find('[data-ping=pass]').textContent==='傳送','私訊 KAI')
    }else{
      ping('pass');check(signal().notice.includes('還沒接穩'),'提早交棒未通過')
      await until(()=>find('.baton-cue').dataset.open==='true','交棒時機')
    }
    ping('pass')
  }
  await until(()=>find('#signal-screen').dataset.stage==='quiet','運動會結局')
  await wait(1100)
  check(find('.race-finale').naturalWidth>0,'運動會插圖顯示')
  ping('final');await until(()=>find('#signal-screen').dataset.stage==='boss49','最終戰')
  ping('contain');ping('cover');ping('contain')
  check(signal().guard===0,'最終戰失敗保留接力')
  ping('resetBoss');ping('cover');ping('exitBoss');ping('final');await load(true)
  await until(()=>find('#signal-screen').dataset.stage==='boss49','最終戰恢復')
  check(signal().seals.length===1,'最終戰退出恢復')
  ping('contain');ping('revoke');check(signal().secured,'阻止三次擴散')
  await until(()=>find('#signal-screen').dataset.stage==='quiet'&&find('[data-ping=reflect]'),'戰後插圖解碼')
  ping('reflect')
  for(const field of d.querySelectorAll('#reflection-form fieldset')) field.querySelector('input').click()
  click('#reflection-submit');click('#reflection-complete')
  check(state().chapter==='CH4_COMPLETE','第四章反思及結局完成')
}
try { await route() } catch(e) { errors.push(String(e)+' '+String(e.stack||'')) }
await fetch('/result',{method:'POST',body:JSON.stringify({steps,errors,viewport:[frame.clientWidth,frame.clientHeight]})})
