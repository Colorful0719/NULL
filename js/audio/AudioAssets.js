// Public build uses existing synthesized effects. No external tracks are bundled.
export const BGM_ASSETS=Object.freeze({});
export const AUDIO_ASSETS=Object.freeze({});
export const SFX_OPTIONS=Object.freeze({
  battle_enter:{volume:.7,cooldown:650},ui_cursor:{volume:.32,cooldown:95},ui_confirm:{volume:.38,cooldown:100},ui_cancel:{volume:.34,cooldown:100},
  player_hit:{volume:.55,cooldown:180},enemy_hit:{volume:.48,cooldown:140},scan:{volume:.38,cooldown:220},communicate:{volume:.32,cooldown:220},
  photo_snap:{volume:.45,cooldown:160},digital_copy:{volume:.36,cooldown:110},share_whoosh:{volume:.42,cooldown:240},tracker_lock:{volume:.4,cooldown:180},
  data_connect:{volume:.34,cooldown:150},phase_transition:{volume:.55,cooldown:900},victory:{volume:.42,cooldown:800}
});

export const SFX_FALLBACKS=Object.freeze({
  battle_enter:[110,.12,'sawtooth'],ui_cursor:[520,.035,'sine'],ui_confirm:[720,.055,'sine'],ui_cancel:[210,.05,'square'],
  player_hit:[95,.09,'sawtooth'],enemy_hit:[145,.07,'square'],scan:[390,.13,'sine'],communicate:[440,.13,'sine'],
  photo_snap:[1800,.025,'square'],digital_copy:[760,.04,'square'],share_whoosh:[240,.12,'sawtooth'],tracker_lock:[980,.08,'square'],
  data_connect:[610,.06,'sine'],phase_transition:[82,.16,'sawtooth'],victory:[740,.13,'sine']
});
