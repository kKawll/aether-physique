// Procedural Web Audio API Sound Effects Engine (pop, click, success, error, rank-up)
window.SoundFX = (function() {
  let ctx = null;

  function getCtx() {
    if (!window.AppState || !window.AppState.settings.sound) return null;
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      ctx = new AudioCtx();
    }
    if (ctx.state === "suspended") {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  // Subtle crisp UI click
  function playClick() {
    const c = getCtx();
    if (!c) return;
    const now = c.currentTime;
    const osc = c.createOscillator();
    const gain = c.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(680, now);
    osc.frequency.exponentialRampToValueAtTime(220, now + 0.045);

    gain.gain.setValueAtTime(0.09, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);

    osc.connect(gain);
    gain.connect(c.destination);
    osc.start(now);
    osc.stop(now + 0.055);
  }

  // Soft tactile pop
  function playPop() {
    const c = getCtx();
    if (!c) return;
    const now = c.currentTime;
    const osc = c.createOscillator();
    const gain = c.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(340, now);
    osc.frequency.exponentialRampToValueAtTime(620, now + 0.065);

    gain.gain.setValueAtTime(0.11, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);

    osc.connect(gain);
    gain.connect(c.destination);
    osc.start(now);
    osc.stop(now + 0.085);
  }

  // Pleasant 2-note chime for theory validation
  function playSuccess() {
    const c = getCtx();
    if (!c) return;
    const now = c.currentTime;
    const notes = [523.25, 783.99]; // C5 -> G5
    notes.forEach((freq, idx) => {
      const t0 = now + idx * 0.09;
      const osc = c.createOscillator();
      const gain = c.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, t0);
      gain.gain.setValueAtTime(0.001, t0);
      gain.gain.linearRampToValueAtTime(0.12, t0 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, t0 + 0.28);
      osc.connect(gain);
      gain.connect(c.destination);
      osc.start(t0);
      osc.stop(t0 + 0.3);
    });
  }

  // Celebratory triad chord for completing exercises / conclusion test
  function playComplete() {
    const c = getCtx();
    if (!c) return;
    const now = c.currentTime;
    const notes = [523.25, 659.25, 783.99, 1046.5]; // C5 E5 G5 C6
    notes.forEach((freq, idx) => {
      const t0 = now + idx * 0.075;
      const osc = c.createOscillator();
      const gain = c.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(freq, t0);
      gain.gain.setValueAtTime(0.001, t0);
      gain.gain.linearRampToValueAtTime(0.11, t0 + 0.025);
      gain.gain.exponentialRampToValueAtTime(0.001, t0 + 0.45);
      osc.connect(gain);
      gain.connect(c.destination);
      osc.start(t0);
      osc.stop(t0 + 0.48);
    });
  }

  // Soft muted double-thud when score < 80%
  function playError() {
    const c = getCtx();
    if (!c) return;
    const now = c.currentTime;
    [220, 175].forEach((freq, idx) => {
      const t0 = now + idx * 0.11;
      const osc = c.createOscillator();
      const gain = c.createGain();
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(freq, t0);
      osc.frequency.exponentialRampToValueAtTime(freq * 0.8, t0 + 0.1);

      const filter = c.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(520, t0);

      gain.gain.setValueAtTime(0.08, t0);
      gain.gain.exponentialRampToValueAtTime(0.001, t0 + 0.12);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(c.destination);
      osc.start(t0);
      osc.stop(t0 + 0.13);
    });
  }

  // Valorant-inspired cinematic rank-up audio: riser -> impact -> crystalline chord
  function playRankUp() {
    const c = getCtx();
    if (!c) return;
    const now = c.currentTime;

    // 1. Sub-bass riser (0.0 -> 0.8s)
    const riser = c.createOscillator();
    const riserGain = c.createGain();
    riser.type = "sawtooth";
    riser.frequency.setValueAtTime(95, now);
    riser.frequency.exponentialRampToValueAtTime(380, now + 0.78);
    const riserFilter = c.createBiquadFilter();
    riserFilter.type = "lowpass";
    riserFilter.frequency.setValueAtTime(220, now);
    riserFilter.frequency.exponentialRampToValueAtTime(2200, now + 0.78);
    riserGain.gain.setValueAtTime(0.001, now);
    riserGain.gain.linearRampToValueAtTime(0.11, now + 0.72);
    riserGain.gain.exponentialRampToValueAtTime(0.001, now + 0.82);
    riser.connect(riserFilter);
    riserFilter.connect(riserGain);
    riserGain.connect(c.destination);
    riser.start(now);
    riser.stop(now + 0.85);

    // 2. Impact boom at 0.8s
    const boom = c.createOscillator();
    const boomGain = c.createGain();
    boom.type = "sine";
    boom.frequency.setValueAtTime(160, now + 0.78);
    boom.frequency.exponentialRampToValueAtTime(38, now + 1.35);
    boomGain.gain.setValueAtTime(0.24, now + 0.78);
    boomGain.gain.exponentialRampToValueAtTime(0.001, now + 1.45);
    boom.connect(boomGain);
    boomGain.connect(c.destination);
    boom.start(now + 0.78);
    boom.stop(now + 1.5);

    // 3. Heroic shimmer chord (D major 9) at 0.8s
    const chord = [293.66, 440.0, 554.37, 659.25, 880.0, 1174.66];
    chord.forEach((freq, i) => {
      const t0 = now + 0.79 + i * 0.03;
      const osc = c.createOscillator();
      const gain = c.createGain();
      osc.type = i % 2 === 0 ? "triangle" : "sine";
      osc.frequency.setValueAtTime(freq, t0);
      gain.gain.setValueAtTime(0.001, t0);
      gain.gain.linearRampToValueAtTime(0.085, t0 + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0008, t0 + 1.65);
      osc.connect(gain);
      gain.connect(c.destination);
      osc.start(t0);
      osc.stop(t0 + 1.7);
    });
  }

  return {
    playClick,
    playPop,
    playSuccess,
    playComplete,
    playError,
    playRankUp
  };
})();
