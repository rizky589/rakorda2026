// MusicPlayer — Web Audio API: synthesize ambient underwater sound
// No external audio file needed — pure oscillators & noise
import { useState, useEffect, useRef } from 'react';
import { Volume2, VolumeX, Music } from 'lucide-react';

function createOceanAmbience(ctx) {
  const nodes = [];

  // ── 1. Pink-ish noise (ocean waves / water rushing) ──────────────────
  const bufferSize = ctx.sampleRate * 4; // 4-second loop buffer
  const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const noiseData   = noiseBuffer.getChannelData(0);

  // Pink noise approximation via Paul Kellet's method
  let b0=0,b1=0,b2=0,b3=0,b4=0,b5=0,b6=0;
  for (let i = 0; i < bufferSize; i++) {
    const white = Math.random() * 2 - 1;
    b0 = 0.99886*b0 + white*0.0555179;
    b1 = 0.99332*b1 + white*0.0750759;
    b2 = 0.96900*b2 + white*0.1538520;
    b3 = 0.86650*b3 + white*0.3104856;
    b4 = 0.55000*b4 + white*0.5329522;
    b5 = -0.7616*b5 - white*0.0168980;
    noiseData[i] = (b0+b1+b2+b3+b4+b5+b6+white*0.5362) * 0.05;
    b6 = white * 0.115926;
  }
  const noiseSource = ctx.createBufferSource();
  noiseSource.buffer = noiseBuffer;
  noiseSource.loop   = true;

  // Low-pass filter to make it ocean-like (deep muffled rumble)
  const noiseFilter = ctx.createBiquadFilter();
  noiseFilter.type      = 'lowpass';
  noiseFilter.frequency.value = 400;
  noiseFilter.Q.value   = 0.5;

  const noiseGain = ctx.createGain();
  noiseGain.gain.value  = 0.25;

  noiseSource.connect(noiseFilter);
  noiseFilter.connect(noiseGain);
  noiseGain.connect(ctx.destination);
  noiseSource.start();
  nodes.push(noiseSource, noiseFilter, noiseGain);

  // ── 2. Deep underwater drone (low oscillator) ─────────────────────────
  const drone = ctx.createOscillator();
  drone.type      = 'sine';
  drone.frequency.value = 55; // A1 — deep rumble

  // Slow LFO to make it "breathe"
  const lfo = ctx.createOscillator();
  lfo.frequency.value = 0.08;
  const lfoGain = ctx.createGain();
  lfoGain.gain.value = 8;
  lfo.connect(lfoGain);
  lfoGain.connect(drone.frequency);

  const droneGain = ctx.createGain();
  droneGain.gain.value = 0.08;
  drone.connect(droneGain);
  droneGain.connect(ctx.destination);
  drone.start();
  lfo.start();
  nodes.push(drone, lfo, lfoGain, droneGain);

  // ── 3. Mid-range shimmer (higher harmonic, very soft) ────────────────
  const shimmer = ctx.createOscillator();
  shimmer.type      = 'sine';
  shimmer.frequency.value = 220; // A3

  const shimmerLfo = ctx.createOscillator();
  shimmerLfo.frequency.value = 0.05;
  const shimmerLfoGain = ctx.createGain();
  shimmerLfoGain.gain.value = 5;
  shimmerLfo.connect(shimmerLfoGain);
  shimmerLfoGain.connect(shimmer.frequency);

  const shimmerGain = ctx.createGain();
  shimmerGain.gain.value = 0.03;
  shimmer.connect(shimmerGain);
  shimmerGain.connect(ctx.destination);
  shimmer.start();
  shimmerLfo.start();
  nodes.push(shimmer, shimmerLfo, shimmerLfoGain, shimmerGain);

  // ── 4. Random bubble pops ─────────────────────────────────────────────
  const scheduleBubble = () => {
    const t = ctx.currentTime + Math.random() * 3 + 0.5;
    const osc  = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(800 + Math.random()*400, t);
    osc.frequency.exponentialRampToValueAtTime(200, t + 0.15);
    gain.gain.setValueAtTime(0, t);
    gain.gain.linearRampToValueAtTime(0.12, t + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.15);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(t);
    osc.stop(t + 0.2);
    nodes.push(osc, gain);
    return setTimeout(scheduleBubble, (Math.random() * 2500 + 500));
  };
  const bubbleTimer = scheduleBubble();

  return {
    nodes,
    bubbleTimer,
    stop: () => {
      clearTimeout(bubbleTimer);
      nodes.forEach(n => {
        try { if (n.stop) n.stop(); } catch(_) {}
        try { n.disconnect(); } catch(_) {}
      });
    },
  };
}

export default function MusicPlayer() {
  const [playing, setPlaying]   = useState(false);
  const [volume,  setVolume]    = useState(0.6);
  const [showVol, setShowVol]   = useState(false);
  const [started, setStarted]   = useState(false);
  const ctxRef    = useRef(null);
  const masterRef = useRef(null);
  const ambiRef   = useRef(null);

  const start = async () => {
    if (!ctxRef.current) {
      ctxRef.current  = new (window.AudioContext || window.webkitAudioContext)();
      masterRef.current = ctxRef.current.createGain();
      masterRef.current.gain.value = volume;
      masterRef.current.connect(ctxRef.current.destination);
    }
    if (ctxRef.current.state === 'suspended') {
      await ctxRef.current.resume();
    }
    if (!ambiRef.current) {
      ambiRef.current = createOceanAmbience(ctxRef.current);
    }
    setPlaying(true);
    setStarted(true);
  };

  const stop = () => {
    if (ambiRef.current) {
      ambiRef.current.stop();
      ambiRef.current = null;
    }
    if (ctxRef.current) {
      ctxRef.current.suspend();
    }
    setPlaying(false);
  };

  const toggle = () => {
    if (playing) stop();
    else start();
  };

  // Volume control
  useEffect(() => {
    if (masterRef.current) {
      masterRef.current.gain.value = volume;
    }
  }, [volume]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (ambiRef.current) ambiRef.current.stop();
      if (ctxRef.current)  ctxRef.current.close();
    };
  }, []);

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-2">
      {/* Volume slider — shown on hover */}
      {showVol && (
        <div className="glass-card px-4 py-3 flex flex-col items-center gap-2 mb-1"
          style={{ minWidth: 44 }}>
          <span className="font-display text-biolume text-xs tracking-widest">VOL</span>
          <input
            type="range"
            min="0" max="1" step="0.05"
            value={volume}
            onChange={e => setVolume(parseFloat(e.target.value))}
            className="w-24 accent-biolume cursor-pointer"
            style={{ writingMode: 'horizontal-tb', direction: 'ltr' }}
          />
          <span className="text-ocean-100/50 text-xs font-body">{Math.round(volume*100)}%</span>
        </div>
      )}

      {/* Main toggle button */}
      <div className="flex items-center gap-2">
        {/* Volume toggle */}
        <button
          onClick={() => setShowVol(v => !v)}
          aria-label="Volume"
          className="w-10 h-10 rounded-full glass-card border border-biolume/20 flex items-center justify-center text-biolume/60 hover:text-biolume hover:border-biolume/50 transition-all"
        >
          {volume === 0 ? <VolumeX className="w-4 h-4"/> : <Volume2 className="w-4 h-4"/>}
        </button>

        {/* Play/pause */}
        <button
          onClick={toggle}
          aria-label={playing ? 'Pause musik' : 'Putar musik laut'}
          className="group relative w-14 h-14 rounded-full border-2 flex items-center justify-center transition-all duration-300"
          style={{
            background: playing
              ? 'rgba(0,245,196,0.15)'
              : 'rgba(10,45,77,0.6)',
            borderColor: playing ? '#00f5c4' : 'rgba(0,245,196,0.3)',
            backdropFilter: 'blur(12px)',
            boxShadow: playing
              ? '0 0 25px rgba(0,245,196,0.35), 0 0 50px rgba(0,245,196,0.15)'
              : 'none',
          }}
        >
          {/* Pulse ring when playing */}
          {playing && (
            <>
              <div className="absolute inset-0 rounded-full border border-biolume/40 animate-ping" style={{ animationDuration: '2s' }}/>
              <div className="absolute inset-0 rounded-full border border-biolume/20 animate-ping" style={{ animationDuration: '2s', animationDelay: '0.5s' }}/>
            </>
          )}

          {playing ? (
            <span className="text-xl relative z-10">⏸</span>
          ) : (
            <Music className="w-6 h-6 text-biolume relative z-10" />
          )}
        </button>
      </div>

      {/* Label */}
      <div className="text-center">
        <p className="font-display text-biolume/50 text-xs tracking-widest">
          {playing ? '🌊 AMBIENT ON' : started ? '⏸ PAUSED' : '🎵 OCEAN SOUND'}
        </p>
      </div>
    </div>
  );
}
