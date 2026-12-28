const sceneAssetUrls = (scene) => {
  const urls = [scene?.mapArt?.baseImage, scene?.mapArt?.objectImage, scene?.mapArt?.playerSprite?.sheet];
  for (const entity of scene?.entities ?? []) urls.push(entity.mapSprite?.sheet,entity.image,entity.interactionIcon );
  for (const enemy of scene?.roamingEnemies ?? []) urls.push(enemy.sprite);
  return [...new Set(urls.filter(Boolean))];
};

export class MapAssetCache {
  constructor({ ImageClass = globalThis.Image } = {}) {
    this.ImageClass = ImageClass;
    this.entries = new Map();
  }

  preload(url) {
    if (!url || typeof this.ImageClass !== 'function') return Promise.resolve(false);
    if (this.entries.has(url)) return this.entries.get(url);
    const promise = new Promise((resolve) => {
      const image = new this.ImageClass();
      image.decoding = 'async';
      image.onload = async () => {
        try { await image.decode?.(); } catch {}
        resolve(true);
      };
      image.onerror = () => resolve(false);
      image.src = url;
      if (image.complete && image.naturalWidth > 0) image.onload();
    });
    this.entries.set(url, promise);
    return promise;
  }

  preloadScene(scene) {
    if(scene?.id?.startsWith('ch2_'))return Promise.all([this.preload(scene.mapArt?.baseImage)]);
    return Promise.all(sceneAssetUrls(scene).map((url) => this.preload(url)));
  }

  preloadNeighbors(scene, scenes) {
    const ids = new Set((scene?.connections ?? []).map((connection) => connection.to));
    for (const trigger of scene?.triggers ?? []) {
      if (trigger.type !== 'exit') continue;
      ids.add(trigger.to);
      if (trigger.destinationWhen?.to) ids.add(trigger.destinationWhen.to);
    }
    const generation=this.generation=(this.generation||0)+1;
    if(scene.id.startsWith('ch2_')||globalThis.navigator?.connection?.saveData)return Promise.resolve([]);
    const queue=scenes.filter(s=>ids.has(s.id)&&!s.id.startsWith('ch2_')).map(s=>s.mapArt?.baseImage).filter(Boolean);
    const run=async()=>{for(const url of queue){if(generation!==this.generation)return;await this.preload(url)}};
    if(globalThis.requestIdleCallback){requestIdleCallback(run);return Promise.resolve([])}
    return run();
  }

  has(url) { return this.entries.has(url); }
}
