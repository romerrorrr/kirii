import { Camera } from './camera.js';

// The phone itself: live camera, microphone, and what is kept inside it
export class Device extends Camera {
  // ---- the real phone: camera, microphone and what it keeps ----------------
  // the camera is only open while its window is on screen
  async eyeOpen() {
    if (this.eye || this.eyeBusy || this.state.cam === 'no' || !navigator.mediaDevices) { if (!navigator.mediaDevices && this.state.cam !== 'no') this.setState({ cam: 'no' }); return; }
    this.eyeBusy = true;
    try {
      const st = await navigator.mediaDevices.getUserMedia({ audio: false, video: { facingMode: { ideal: this.state.front ? 'user' : 'environment' }, width: { ideal: 1920 }, height: { ideal: 1440 } } });
      this.eyeBusy = false; if (!this.eyeWanted() || !this.vid) { st.getTracks().forEach((t) => t.stop()); return; }
      this.eye = st; this.eyeEl = this.vid; this.vid.srcObject = st; st.getVideoTracks()[0].onended = () => this.eyeShut(); this.vid.onplaying = () => { if (this.eye) this.setState({ cam: 'on', cx: .5, cy: .5 }); }; await this.vid.play();
    } catch (e) { this.eyeBusy = false; if (e && e.name === 'AbortError') return; this.eyeShut(); this.setState({ cam: 'no' }); }
  }
  eyeShut() { if (this.eye) this.eye.getTracks().forEach((t) => t.stop()); this.eye = null; if (this.vid) this.vid.srcObject = null; if (this.state.cam === 'on') this.setState({ cam: null }); }
  eyeWanted() { return this.live && this.view() === 'capture' && this.state.mode < 2 && !this.state.own && document.visibilityState === 'visible'; }
  eyeOn() { return !!(this.eye && this.state.cam === 'on' && this.vid && this.vid.videoWidth); }
  // sound: the level of the room draws the pen line, the recorder keeps the real thing
  async earOpen() {
    try {
      const st = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: true } }), C = window.AudioContext || window.webkitAudioContext, a = new C(), n = a.createAnalyser(); n.fftSize = 1024; a.createMediaStreamSource(st).connect(n); if (a.state === 'suspended') a.resume();
      const r = new MediaRecorder(st), parts = [], buf = new Uint8Array(1024); r.ondataavailable = (e) => { if (e.data.size) parts.push(e.data); };
      const ear = this.ear = { lv: [], tick: () => { n.getByteTimeDomainData(buf); let s = 0; for (let i = 0; i < 1024; i++) { const d = (buf[i] - 128) / 128; s += d * d; } ear.lv.push(Math.round(Math.min(1, Math.sqrt(s / 1024) * 5) * 100) / 100); }, end: () => new Promise((ok) => { r.onstop = () => { st.getTracks().forEach((t) => t.stop()); a.close(); const f = new FileReader(); f.onload = () => ok(f.result); f.onerror = () => ok(null); f.readAsDataURL(new Blob(parts, { type: r.mimeType })); }; if (r.state === 'inactive') r.onstop(); else r.stop(); }) };
      r.start(500); return true;
    } catch (e) { this.ear = null; this.setState({ mic: 'no' }); return false; }
  }
  // pictures from the library come in at a size the phone can keep
  shrink(file, done) { const u = URL.createObjectURL(file), im = new Image(); im.onload = () => { const k = Math.min(1, 1800 / Math.max(im.naturalWidth, im.naturalHeight)), c = document.createElement('canvas'); c.width = Math.round(im.naturalWidth * k); c.height = Math.round(im.naturalHeight * k); c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); URL.revokeObjectURL(u); done(c.toDataURL('image/jpeg', .9)); }; im.onerror = () => URL.revokeObjectURL(u); im.src = u; }
  // everything lives in this phone, in a small database of its own
  componentDidUpdate(pp, ps) {
    if (!this.live || !ps) return; const s = this.state;
    if (ps.finds !== s.finds) { const was = new Map(ps.finds.map((f) => [f.id, f])), is = new Set(s.finds.map((f) => f.id)); this.props.keep.finds(s.finds.filter((f) => was.get(f.id) !== f), ps.finds.filter((f) => !is.has(f.id)).map((f) => f.id)).catch(() => this.setState({ warn: 'There is no room left in this phone. The last find is not safe yet.' })); }
    if (this.props.keep.KEYS.some((k) => ps[k] !== s[k])) { clearTimeout(this.kt); this.kt = setTimeout(() => this.keepNow(), 400); }
  }
  keepNow() { clearTimeout(this.kt); const o = {}; this.props.keep.KEYS.forEach((k) => { o[k] = this.state[k]; }); this.props.keep.state(o).catch(() => {}); }
  async copyOut() { const b = new Blob([JSON.stringify(await this.props.keep.all())], { type: 'application/json' }), d = new Date(), name = 'kiri-' + d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0') + '.json'; this.handOver(b, name); }
  async handOver(blob, name) { const f = new File([blob], name, { type: blob.type }); if (navigator.canShare && navigator.canShare({ files: [f] })) { try { await navigator.share({ files: [f] }); return; } catch (e) { if (e.name === 'AbortError') return; } } const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 20000); }
  async copyIn(file) { try { const o = JSON.parse(await file.text()); if (!o || o.kiri !== 1 || !Array.isArray(o.finds)) throw 0; const have = new Set(this.state.finds.map((f) => f.id)), add = o.finds.filter((f) => f && f.id && Array.isArray(f.tags) && !have.has(f.id)); this.setState({ finds: this.state.finds.concat(add).sort((a, b) => (a.at || 0) - (b.at || 0)), walks: this.state.walks.length ? this.state.walks : (o.state && o.state.walks) || [], warn: add.length + (add.length === 1 ? ' find' : ' finds') + ' brought back.', sheet: null }); } catch (e) { this.setState({ warn: 'That file is not a copy made by Kiri.', sheet: null }); } }
}
