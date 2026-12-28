import { Game } from './core/Game.js?v=task10master';
import { installCh2BossDiagnostics } from './final/Ch2BossDiagnostics.js';

const game = new Game(document.querySelector('#app'));
installCh2BossDiagnostics(game);
if(new URLSearchParams(location.search).has('bossDebug'))globalThis.__CH2_BOSS_DEBUG_GAME__=game;
function launch(){
  game.saveManager.beginTiming(game.root);
  game.initialize().catch(error=>console.error(error));
}
if(navigator.locks?.request){
  importLock();
}else launch();
function importLock(){
  navigator.locks.request('NULL:'+game.saveManager.slot,{ifAvailable:true},lock=>{
    if(!lock){
      document.querySelector('#data-status').textContent='此遊戲已在另一分頁開啟，請先關閉另一頁再重試。';
      const retry=document.querySelector('#retry-load');retry.hidden=false;retry.onclick=()=>location.reload();return;
    }
    launch();
    return new Promise(resolve=>window.addEventListener('pagehide',()=>resolve(),{once:true}));
  }).catch(()=>{if(!game.saveManager.guarded)launch()});
  window.addEventListener('pageshow',e=>{if(e.persisted)location.reload()});
}
