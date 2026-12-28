import { GAME_STATE_VERSION, initialGameState } from '../core/GameState.js?v=24p10';

export const SAVE_KEY = 'nullPrivacyRpg.save.v1';
export const LEGACY_GAME_STATE_VERSIONS = Object.freeze(['0.1.0','0.2.0','0.3.0']);

const blockedKeys = new Set(['__proto__', 'constructor', 'prototype']);
const isRecord = (value) => value !== null && typeof value === 'object' && !Array.isArray(value);

const mergeState = (defaults, saved) => {
  if (Array.isArray(defaults)) return Array.isArray(saved) ? structuredClone(saved) : structuredClone(defaults);
  if (!isRecord(defaults)) return saved === undefined ? structuredClone(defaults) : structuredClone(saved);
  const result = structuredClone(defaults);
  if (!isRecord(saved)) return result;
  Object.entries(saved).forEach(([key, value]) => {
    if (blockedKeys.has(key)) return;
    result[key] = key in defaults ? mergeState(defaults[key], value) : structuredClone(value);
  });
  return result;
};

export const migrateGameState = (savedState) => {
  if (!isRecord(savedState)) throw new Error('存檔狀態格式無效。');
  if (savedState.version !== GAME_STATE_VERSION && !LEGACY_GAME_STATE_VERSIONS.includes(savedState.version)) {
    throw new Error('存檔版本不相容。');
  }
  const migrated = mergeState(initialGameState, savedState);
  migrated.version = GAME_STATE_VERSION;
  return migrated;
};

export class SaveManager {
  constructor(gameState, storage = window.localStorage) {
    this.gameState = gameState;
    this.storage = storage;
    this.slot=SAVE_KEY;this.expected=storage.getItem(SAVE_KEY);
  }
  watch(){
    this.guarded=true;
    window.addEventListener('storage',e=>{
      if(e.storageArea===this.storage&&(e.key===SAVE_KEY||e.key===null))this.writable();
    });
  }
  writable(){
    if(!this.guarded)return true;
    if(!this.conflict&&this.expected===this.storage.getItem(SAVE_KEY))return true;
    if(!this.conflict){this.conflict=true;this.onConflict?.()}
    return false;
  }
  beginTiming(root){
    this.watch();
    let last=performance.now(),chapter=0;
    this.clock=()=>{
      const now=performance.now(),delta=now-last;last=now;
      if(chapter&&delta>0&&delta<5000)this.gameState.update('flags.playMs.c'+chapter,x=>(x||0)+Math.round(delta));
      const f=this.gameState.get('flags');
      chapter=document.hidden||!root.querySelector('#title-screen')?.hidden||f.ch4Complete?0:
        this.gameState.get('activeFlow.ch4')?4:f.ch3Complete?0:this.gameState.get('activeFlow.ch3')?3:f.ch2Complete?0:
        f.ch2Started||f.ch2OpeningStarted||f.ch2OpeningSeen?2:f.ch1Complete?0:1;
    };
    this.clockReset=()=>{chapter=0;last=performance.now()};
    setInterval(this.clock,1000);
    document.addEventListener('visibilitychange',()=>{this.clock();if(document.hidden&&this.hasSave()&&!this.conflict&&root.querySelector('#title-screen')?.hidden)this.save()});
    window.addEventListener('pagehide',()=>{if(this.hasSave()&&root.querySelector('#title-screen')?.hidden&&!this.conflict)this.save()});
  }

  timestamp(){
    try{return JSON.parse(this.storage.getItem(SAVE_KEY))?.savedAt;}catch{return null;}
  }
  backup() {
    if(!this.writable())return;
    const old=this.storage.getItem(SAVE_KEY);
    if(old)this.storage.setItem(SAVE_KEY+'.backup',old);
  }
  hasBackup(){return !!this.storage.getItem(SAVE_KEY+'.backup');}
  restoreBackup() {
    if(!this.writable())return;
    const old=this.storage.getItem(SAVE_KEY+'.backup');
    if(!old)return;
    migrateGameState(JSON.parse(old).state);
    const current=this.storage.getItem(SAVE_KEY);
    this.storage.setItem(SAVE_KEY,old);this.expected=old;this.clockReset?.();
    if(current)this.storage.setItem(SAVE_KEY+'.backup',current);
  }
  hasSave() { return this.storage.getItem(SAVE_KEY) !== null; }

  save() {
    if(!this.writable())return;
    this.clock?.();const payload = { savedAt: new Date().toISOString(), state: this.gameState.get() };
    const raw=JSON.stringify(payload);this.storage.setItem(SAVE_KEY,raw);this.expected=raw;
    return payload;
  }

  load() {
    if(!this.writable())return null;this.clockReset?.();
    const raw = this.storage.getItem(SAVE_KEY);
    if (!raw) return null;
    try {
      const payload = JSON.parse(raw);
      if (!payload?.state) throw new Error('存檔內容不完整。');
      const migratedState = migrateGameState(payload.state);
      this.gameState.replace(migratedState);
      if (payload.state.version !== GAME_STATE_VERSION) this.save();
      return payload;
    } catch (error) {
      throw new Error(`無法讀取存檔：${error.message}`);
    }
  }

  eraseLearning() {
    if(!this.writable())return;
    this.storage.removeItem(SAVE_KEY+'.backup');
    this.storage.removeItem(SAVE_KEY);this.expected=null;this.clockReset?.();
    this.gameState.replace(initialGameState);
  }
  reset() {
    if(!this.writable())return;
    this.backup();
    this.storage.removeItem(SAVE_KEY);this.expected=null;this.clockReset?.();
    this.gameState.replace(initialGameState);
    return this.gameState.get();
  }
}
