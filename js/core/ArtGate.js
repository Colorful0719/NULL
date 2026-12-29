export class ArtGate {
  constructor(files) {
    this.files = files;
    this.images = [];
    this.ready = false;
  }

  prepare() {
    if (this.pending) return this.pending;
    if (typeof Image === 'undefined' || !Image.prototype?.decode) {
      this.ready = true;
      return Promise.resolve(true);
    }
    this.images = this.files.map(file => {
      const img = new Image();
      img.src = 'assets/ch34/' + file + '.webp';
      return img;
    });
    this.pending = Promise.all(this.images.map(img => img.decode())).then(() => {
      this.ready = true;
      return true;
    }).catch(() => {
      this.pending = null;
      return false;
    });
    return this.pending;
  }

  wait(container, label, resume) {
    const pending = this.prepare();
    if (this.ready) return false;
    const status = document.createElement('p');
    status.setAttribute('role', 'status');
    status.textContent = '正在準備' + label + '…';
    container.replaceChildren(status);
    pending.then(ok => {
      if (!status.isConnected || container.closest('[hidden]')) return;
      if (ok) return resume();
      status.textContent = label + '載入失敗，請檢查連線。';
      const retry = document.createElement('button');
      retry.textContent = '重新載入';
      retry.onclick = resume;
      status.append(retry);
    });
    return true;
  }
}
