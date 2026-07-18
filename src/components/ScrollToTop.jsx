// ScrollToTop — Submarine button (pengganti Roket)
import { useState, useEffect } from 'react';

export default function ScrollToTop() {
  const [visible, setVisible] = useState(false);
  const [launching, setLaunching] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleClick = () => {
    setLaunching(true);
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      setTimeout(() => setLaunching(false), 1000);
    }, 300);
  };

  return (
    <>
      {launching && (
        <div
          className="fixed bottom-0 left-1/2 -translate-x-1/2 pointer-events-none flex flex-col items-center"
          style={{ zIndex: 9999 }}
        >
          <div
            className="relative"
            style={{
              animation: 'subLaunch 1.2s cubic-bezier(0.4, 0, 0.2, 1) forwards',
            }}
          >
            <div className="text-6xl relative z-10">🐙</div>

            {/* Efek Asap/Buih Air di bawah kapal (meniru semburan roket) */}
            <div className="absolute top-full left-1/2 -translate-x-1/2 flex flex-col items-center -mt-2">
              <div className="w-6 h-6 bg-white/90 rounded-full blur-[2px] animate-ping" />
              <div className="w-10 h-10 bg-biolume/60 rounded-full blur-[4px] -mt-4 animate-pulse" />
              <div className="w-16 h-16 bg-ocean-400/40 rounded-full blur-md -mt-6" />
              <div className="w-20 h-24 bg-gradient-to-b from-white/20 to-transparent blur-lg -mt-8" />
            </div>
          </div>

          <style>{`
            @keyframes subLaunch {
              0%   { transform: translateY(100px) scale(0.8); opacity: 0; }
              10%  { transform: translateY(0) scale(1); opacity: 1; }
              40%  { transform: translateY(-30vh) scale(1.1); opacity: 1; }
              100% { transform: translateY(-120vh) scale(0.5); opacity: 0; }
            }
          `}</style>
        </div>
      )}

      {/* Button */}
      <button
        onClick={handleClick}
        aria-label="Kembali ke atas"
        className="fixed bottom-6 left-6 z-50 transition-all duration-500"
        style={{
          opacity: visible ? 1 : 0,
          transform: visible ? 'translateY(0)' : 'translateY(20px)',
          pointerEvents: visible ? 'auto' : 'none',
        }}
      >
        <div className="relative group">
          {/* Sonar rings */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="absolute w-12 h-12 rounded-full border border-biolume/40 scale-100 opacity-0 group-hover:opacity-100 group-hover:scale-150 transition-all duration-500" />
          </div>

          {/* Main button */}
          <div className="w-14 h-14 rounded-full bg-ocean-800/80 border-2 border-biolume/60 backdrop-blur-md flex items-center justify-center text-2xl hover:border-biolume hover:bg-biolume/10 transition-all hover:scale-110 animate-float shadow-lg"
            style={{ boxShadow: '0 0 20px rgba(0,245,196,0.2)' }}>
            🏴‍☠️
          </div>

          {/* Tooltip */}
          <div className="absolute left-16 top-1/2 -translate-y-1/2 bg-ocean-800/90 border border-biolume/20 rounded-lg px-3 py-1.5 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
            <p className="font-display text-xs text-biolume">Kembali ke Permukaan</p>
          </div>
        </div>
      </button>
    </>
  );
}
