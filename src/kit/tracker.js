// Opens a camera and feeds its frames to the pose worker. The picture never leaves the device.
import WORKER_SRC from 'virtual:pose-worker';
export const cameraAllowed = () => !!(window.isSecureContext && navigator.mediaDevices?.getUserMedia);
export function cameraError(e) {
  if (e?.name === 'NotAllowedError') return 'Camera access is blocked. Allow the camera for this page in your browser, then try again.';
  if (e?.name === 'NotFoundError' || e?.name === 'OverconstrainedError') return 'No camera was found on this device. Use a phone as the camera instead.';
  if (e?.name === 'NotReadableError') return 'Another app is using the camera. Close it, then try again.';
  return 'The camera could not start: ' + (e?.message || e);
}
async function bytes(url, size, add) {
  const r = await fetch(url); if (!r.ok) throw new Error('Could not download the body tracker'); if (!r.body?.getReader) { const b = await r.arrayBuffer(); add(size); return b; }
  const rd = r.body.getReader(), parts = []; let n = 0; for (;;) { const { done, value } = await rd.read(); if (done) break; parts.push(value); n += value.length; add(value.length); }
  const out = new Uint8Array(n); let o = 0; for (const p of parts) { out.set(p, o); o += p.length; } return out.buffer;
}
export class Tracker {
  constructor(onPose, onLoad) { this.onPose = onPose; this.onLoad = onLoad || (() => {}); this.video = document.createElement('video'); this.video.playsInline = this.video.muted = true; this.video.setAttribute('playsinline', ''); }
  load() {
    return this.ready ??= (async () => {
      let got = 0; const add = n => { got += n; this.onLoad(Math.min(1, got / 15.6e6)); };
      const [loader, wasm, model] = await Promise.all([bytes('track/loader.js', 2e5, add), bytes('track/pose.wasm', 95e5, add), bytes('track/pose.task', 58e5, add)]);
      this.worker = new Worker(URL.createObjectURL(new Blob([WORKER_SRC], { type: 'text/javascript' })));
      await new Promise((ok, bad) => {
        this.worker.onmessage = ({ data }) => data.type === 'ready' ? ok() : bad(new Error(data.message)); this.worker.onerror = e => bad(new Error(e.message || 'The body tracker failed to start'));
        this.worker.postMessage({ type: 'init', loader, wasm, model }, [loader, wasm, model]);
      });
      this.worker.onmessage = ({ data }) => { if (data.type !== 'pose') return; this.busy = false; if (this.running) this.onPose(data.d, data.aspect, data.t); };
    })().catch(e => { this.ready = null; throw e; });
  }
  async start(facing = 'user') {
    this.stop();
    this.stream = await navigator.mediaDevices.getUserMedia({ audio: false, video: { facingMode: facing, width: { ideal: 960 }, height: { ideal: 540 }, frameRate: { ideal: 30 } } });
    this.video.srcObject = this.stream; await this.video.play(); await this.load(); if (!this.stream) return;
    this.running = true; this.busy = false; const run = this.run = {}, v = this.video, next = f => v.requestVideoFrameCallback ? v.requestVideoFrameCallback(f) : requestAnimationFrame(f); let last = -1;
    const tick = async () => {
      if (this.run !== run) return; next(tick); if (this.busy || v.readyState < 2 || v.currentTime === last) return; last = v.currentTime; this.busy = true;
      try { const bitmap = await createImageBitmap(v); this.worker.postMessage({ type: 'frame', bitmap, t: performance.now() }, [bitmap]); } catch { this.busy = false; }
    }; next(tick);
  }
  stop() { this.run = null; this.running = false; this.stream?.getTracks().forEach(t => t.stop()); this.stream = null; this.video.srcObject = null; }
}
