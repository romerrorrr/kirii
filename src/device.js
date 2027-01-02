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
  eyeShut() { if (this.cine) { clearInterval(this.ri); this.dropRec(); this.setState({ rec: null }); } if (this.eye) this.eye.getTracks().forEach((t) => t.stop()); this.eye = null; if (this.vid) this.vid.srcObject = null; if (this.state.cam === 'on') this.setState({ cam: null }); }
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
  // video: what the window shows, film included, recorded with the sound of the room
  canCine() { return this.eyeOn() && !!window.MediaRecorder && !!HTMLCanvasElement.prototype.captureStream; }
  async cineOpen() {
    let mic = null; try { mic = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: true } }); } catch (e) { /* a silent video is still a video */ }
    try {
      const c = document.createElement('canvas'), g = c.getContext('2d'); c.width = 688; c.height = 660;
      const draw = () => {
        const s = this.state; if (s.film && this.vc) { g.imageSmoothingEnabled = ![1, 4, 11].includes(s.film); g.drawImage(this.vc, 0, 0, 688, 660); return; }
        const im = this.vid; if (!im || !im.videoWidth) return; const W = 344, H = 330, z = this.near(), w = im.videoWidth, h = im.videoHeight, k = Math.max(W / w, H / h); g.save(); if (s.front) { g.translate(688, 0); g.scale(-1, 1); } g.drawImage(im, (s.cx * W * (1 - 1 / z) - (W - w * k) * s.cx) / k, (s.cy * H * (1 - 1 / z) - (H - h * k) * s.cy) / k, W / z / k, H / z / k, 0, 0, 688, 660); g.restore();
      };
      draw(); const st = c.captureStream(30); if (mic) mic.getAudioTracks().forEach((t) => st.addTrack(t));
      const type = ['video/mp4;codecs=avc1.42E01E,mp4a.40.2', 'video/mp4', 'video/webm;codecs=vp9,opus', 'video/webm'].find((t) => MediaRecorder.isTypeSupported(t)), r = new MediaRecorder(st, { ...(type ? { mimeType: type } : {}), videoBitsPerSecond: 2400000 }), parts = []; r.ondataavailable = (e) => { if (e.data.size) parts.push(e.data); };
      this.cine = { draw, end: () => new Promise((ok) => { const fin = () => { st.getTracks().forEach((t) => t.stop()); if (!parts.length) return ok(null); const f = new FileReader(); f.onload = () => ok(f.result); f.onerror = () => ok(null); f.readAsDataURL(new Blob(parts, { type: (r.mimeType || type || 'video/mp4').split(';')[0] })); }; r.onstop = fin; if (r.state === 'inactive') fin(); else r.stop(); }) };
      r.start(500); return true;
    } catch (e) { if (mic) mic.getTracks().forEach((t) => t.stop()); this.cine = null; return false; }
  }
  // phones only play video from a real file address, so each kept one gets its own while it is open
  reelUrl(u) {
    if (!u) return null; const K = this.reels || (this.reels = new Map()); if (K.has(u)) return K.get(u);
    const b = atob(u.slice(u.indexOf(',') + 1)), n = new Uint8Array(b.length); for (let i = 0; i < n.length; i++) n[i] = b.charCodeAt(i); const o = URL.createObjectURL(new Blob([n], { type: u.slice(5, u.indexOf(';')) }));
    if (K.size > 3) { const k = K.keys().next().value; URL.revokeObjectURL(K.get(k)); K.delete(k); } K.set(u, o); return o;
  }
  dropRec() { if (this.cine) { this.cine.end(); this.cine = null; } if (this.ear) { this.ear.end(); this.ear = null; } }
  // pictures from the library come in at a size the phone can keep
  shrink(file, done) { const u = URL.createObjectURL(file), im = new Image(); im.onload = () => { const k = Math.min(1, 1800 / Math.max(im.naturalWidth, im.naturalHeight)), c = document.createElement('canvas'); c.width = Math.round(im.naturalWidth * k); c.height = Math.round(im.naturalHeight * k); c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); URL.revokeObjectURL(u); done(c.toDataURL('image/jpeg', .9)); }; im.onerror = () => URL.revokeObjectURL(u); im.src = u; }
  // everything lives in this phone, in a small database of its own
  componentDidUpdate(pp, ps) {
    if (!this.live || !ps) return; const s = this.state;
    if (ps.finds !== s.finds) { const was = new Map(ps.finds.map((f) => [f.id, f])), is = new Set(s.finds.map((f) => f.id)); this.props.keep.finds(s.finds.filter((f) => was.get(f.id) !== f), ps.finds.filter((f) => !is.has(f.id)).map((f) => f.id)).catch(() => this.setState({ warn: 'There is no room left in this phone. The last find is not safe yet.' })); }
    if (ps.things !== s.things) { const a = ps.things || [], b = s.things || [], was = new Map(a.map((f) => [f.id, f])), is = new Set(b.map((f) => f.id)); this.props.keep.things(b.filter((f) => was.get(f.id) !== f), a.filter((f) => !is.has(f.id)).map((f) => f.id)).catch(() => this.setState({ warn: 'There is no room left in this phone. The last reference is not safe yet.' })); }
    if (this.props.keep.KEYS.some((k) => ps[k] !== s[k])) { clearTimeout(this.kt); this.kt = setTimeout(() => this.keepNow(), 400); }
  }
  keepNow() { clearTimeout(this.kt); const o = {}; this.props.keep.KEYS.forEach((k) => { o[k] = this.state[k]; }); this.props.keep.state(o).catch(() => {}); }
  async copyOut() {
    // built in pieces: one long text would be too much for a phone with many videos
    const { finds, things, ...rest } = await this.props.keep.all(), list = (L) => L.flatMap((f, i) => [i ? ',' : '', JSON.stringify(f)]), when = Date.now(), n = finds.length, b = new Blob([JSON.stringify(rest).slice(0, -1), ',"finds":[', ...list(finds), '],"things":[', ...list(things), ']}'], { type: 'application/json' }), d = new Date(), name = 'kiri-' + d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0') + '.json';
    const give = async () => { const ok = await this.handOver(b, name, true); if (ok === 'later') { this.ready = give; this.setState({ sheet: null, warn: 'The copy is ready. Tap here to save it.' }); } else if (ok) this.setState({ copied: { at: when, n }, warn: null }); }; await give();
  }
  /** Gives a file to the phone. True when it left, false when somebody changed their mind, 'later' when the phone wants a new tap. */
  async handOver(blob, name, wait) { const f = new File([blob], name, { type: blob.type }); if (navigator.canShare && navigator.canShare({ files: [f] })) { try { await navigator.share({ files: [f] }); return true; } catch (e) { if (e.name === 'AbortError') return false; if (wait && e.name === 'NotAllowedError' && !this.ready) return 'later'; } } const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 20000); return true; }
  async copyIn(file) { try { const o = JSON.parse(await file.text()); if (!o || o.kiri !== 1 || !Array.isArray(o.finds)) throw 0; const have = new Set(this.state.finds.map((f) => f.id)), add = o.finds.filter((f) => f && f.id && Array.isArray(f.tags) && !have.has(f.id)); const got = new Set((this.state.things || []).map((f) => f.id)); this.setState({ things: (this.state.things || []).concat((Array.isArray(o.things) ? o.things : []).filter((f) => f && f.id && f.kind && !got.has(f.id))), finds: this.state.finds.concat(add).sort((a, b) => (a.at || 0) - (b.at || 0)), walks: this.state.walks.length ? this.state.walks : (o.state && o.state.walks) || [], ...this.studioIn(o.state || {}), kinds: { ...((o.state || {}).kinds || {}), ...(this.state.kinds || {}) }, weeks: { ...((o.state || {}).weeks || {}), ...(this.state.weeks || {}) }, ...(this.state.finds.length ? {} : { copied: { at: Math.max(0, ...add.map((f) => f.at || 0)), n: add.length } }), warn: this.broughtBack(add.length, o.state || {}), sheet: null }); } catch (e) { this.setState({ warn: 'That file is not a copy made by Kiri.', sheet: null }); } }
  // the studio joins what is there: nothing already on a table or a shelf is replaced
  studioIn(o) {
    const mine = this.state.projects || [], ids = new Set(mine.map((p) => p.id)), projects = mine.concat((Array.isArray(o.projects) ? o.projects : []).filter((p) => p && p.id && p.name && !ids.has(p.id))); if (!o.studio) return { projects };
    const a = this.state.studio || {}, b = o.studio, past = a.past || [], old = new Set(past.map((x) => x.id)); return { projects, studio: { ...b, ...a, past: past.concat((b.past || []).filter((x) => x && x.id && !old.has(x.id))), wall: { ...(b.wall || {}), ...(a.wall || {}) }, hung: [...new Set([...(a.hung || []), ...(b.hung || [])])], year: { ...(b.year || {}), ...(a.year || {}) } } };
  }
  broughtBack(n, o) { const d = ((o.studio || {}).past || []).length; return [n + (n === 1 ? ' find' : ' finds'), d ? d + (d === 1 ? ' daruma' : ' darumas') : ''].filter(Boolean).join(' and ') + ' brought back.'; }
}
