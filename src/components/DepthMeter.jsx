// Depth Meter — scroll progress indicator (pengganti space progress bar)
import { useState, useEffect } from 'react';

export default function DepthMeter() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const el  = document.documentElement;
      const pct = el.scrollTop / (el.scrollHeight - el.clientHeight);
      setProgress(Math.min(pct * 100, 100));
    };
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const depth = Math.round(progress * 30); // 0–3000 m

  return (
    <div className="depth-meter hidden lg:flex" aria-hidden="true">
      <span className="font-display text-biolume/50 text-xs" style={{ writingMode: 'vertical-rl', textOrientation: 'mixed', letterSpacing:'0.15em' }}>
        -{depth}m
      </span>
      <div className="depth-meter-bar">
        <div className="depth-meter-fill" style={{ height: `${progress}%` }} />
      </div>
      <span className="text-biolume/30 text-xs font-display">▼</span>
    </div>
  );
}
