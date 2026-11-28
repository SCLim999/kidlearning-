/* Sound effects made with Web Audio (no sound files to download, works offline). Mute is remembered in localStorage 'bi-mute'.
   Browsers only allow sound after the child has tapped something, which is always the case here. */
const SND = { muted: lsGet('bi-mute') === '1', ctx: null };
function sndCtx() { if (SND.ctx) return SND.ctx; const C = window.AudioContext || window.webkitAudioContext; if (!C) return null; try { SND.ctx = new C(); } catch (e) { SND.ctx = null; } return SND.ctx; }
function tone(freq, start, dur, type, vol) {
  const c = sndCtx(); if (!c) return; const o = c.createOscillator(), g = c.createGain(), t0 = c.currentTime + start;
  o.type = type || 'sine'; o.frequency.setValueAtTime(freq, t0); g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(vol || 0.18, t0 + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  o.connect(g); g.connect(c.destination); o.start(t0); o.stop(t0 + dur + 0.05);
}
const SOUNDS = {
  tap: () => tone(660, 0, 0.08, 'triangle', 0.08),
  good: () => { tone(660, 0, 0.12, 'triangle'); tone(880, 0.1, 0.18, 'triangle'); },
  oops: () => tone(220, 0, 0.22, 'sine', 0.12),
  flip: () => tone(520, 0, 0.06, 'square', 0.04),
  win: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.12, 0.25, 'triangle', 0.16)),
  step: () => tone(392, 0, 0.1, 'triangle', 0.1)
};
function sfx(name) { if (SND.muted || !SOUNDS[name]) return; try { const c = sndCtx(); if (c && c.state === 'suspended') c.resume(); SOUNDS[name](); } catch (e) { /* no sound is fine */ } }
function setMute(m) { SND.muted = !!m; lsSet('bi-mute', m ? '1' : '0'); }
function muteBtn() { return `<button class="btn round mute" data-act="mute" aria-pressed="${SND.muted}" aria-label="${T(SND.muted ? 'snd.on' : 'snd.off')}">${SND.muted ? '🔇' : '🔊'}</button>`; }
