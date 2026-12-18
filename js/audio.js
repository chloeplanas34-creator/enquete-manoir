/* =========================================================
   SND — ambiance et bruitages générés (WebAudio, aucun fichier)
   ========================================================= */
const SND = (() => {
  let ctx = null, master = null, rainNode = null, noiseBuf = null;
  const S = { on: true, rain: false };

  function init() {
    if (ctx) { if (ctx.state === 'suspended') ctx.resume(); return; }
    try {
      ctx = new (window.AudioContext || window.webkitAudioContext)();
      master = ctx.createGain(); master.gain.value = 0.5; master.connect(ctx.destination);
      noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
      const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      if (S.rain) startRain();
    } catch (e) { ctx = null; }
  }
  function tone(freq, dur, type = 'sine', vol = 0.2, when = 0, slide = 0) {
    if (!ctx || !S.on) return;
    const t = ctx.currentTime + when, o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type; o.frequency.setValueAtTime(freq, t);
    if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(20, freq + slide), t + dur);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(master); o.start(t); o.stop(t + dur + 0.05);
  }
  function noise(dur, vol = 0.15, freq = 1800, q = 0.8, when = 0, type = 'bandpass') {
    if (!ctx || !S.on) return;
    const t = ctx.currentTime + when, s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
    s.buffer = noiseBuf; f.type = type; f.frequency.value = freq; f.Q.value = q;
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    s.connect(f); f.connect(g); g.connect(master); s.start(t, Math.random()); s.stop(t + dur + 0.05);
  }
  const FX = {
    click: () => tone(520, 0.05, 'square', 0.04),
    tab: () => { noise(0.08, 0.08, 2400, 1.2); },
    paper: () => { noise(0.22, 0.12, 2800, 0.7); noise(0.12, 0.08, 1200, 0.7, 0.1); },
    type: () => tone(180 + Math.random() * 60, 0.025, 'square', 0.025),
    stamp: () => { tone(110, 0.22, 'sine', 0.5, 0, -60); noise(0.12, 0.3, 400, 0.6); },
    chime: () => { tone(880, 0.5, 'sine', 0.14); tone(1318, 0.7, 'sine', 0.1, 0.12); },
    deduce: () => { tone(523, 0.25, 'triangle', 0.16); tone(659, 0.25, 'triangle', 0.16, 0.1); tone(784, 0.5, 'triangle', 0.18, 0.2); },
    thread: () => { noise(0.18, 0.1, 3600, 2); },
    twist: () => { tone(98, 1.4, 'sawtooth', 0.12, 0, -20); tone(116.5, 1.4, 'sawtooth', 0.1); tone(392, 0.9, 'sine', 0.08, 0.3); noise(0.5, 0.1, 300, 0.5); },
    fail: () => { tone(330, 0.4, 'triangle', 0.18); tone(247, 0.7, 'triangle', 0.18, 0.25); },
    win: () => { [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.55, 'triangle', 0.17, i * 0.14)); },
    secret: () => { tone(196, 0.8, 'sine', 0.2); tone(207.7, 0.8, 'sine', 0.14, 0.05); noise(0.3, 0.06, 500, 0.5); },
    err: () => tone(150, 0.18, 'square', 0.07),
    unlock: () => { tone(300, 0.08, 'square', 0.06); tone(450, 0.12, 'square', 0.06, 0.09); }
  };
  function startRain() {
    if (!ctx || rainNode) return;
    const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), f2 = ctx.createBiquadFilter(), g = ctx.createGain();
    s.buffer = noiseBuf; s.loop = true; f.type = 'bandpass'; f.frequency.value = 1600; f.Q.value = 0.3; f2.type = 'lowpass'; f2.frequency.value = 5000;
    g.gain.value = 0.0; g.gain.linearRampToValueAtTime(0.07, ctx.currentTime + 2);
    s.connect(f); f.connect(f2); f2.connect(g); g.connect(master); s.start(); rainNode = { s, g };
  }
  function stopRain() { if (!rainNode) return; const n = rainNode; rainNode = null; try { n.g.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.6); n.s.stop(ctx.currentTime + 0.7); } catch (e) {} }
  return {
    state: S, init,
    sfx(n) { if (!S.on) return; init(); try { FX[n] && FX[n](); } catch (e) {} },
    setOn(v) { S.on = v; if (!v) stopRain(); else if (S.rain) { init(); startRain(); } },
    setRain(v) { S.rain = v; if (v && S.on) { init(); startRain(); } else stopRain(); }
  };
})();
