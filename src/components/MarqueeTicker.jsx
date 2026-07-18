// MarqueeTicker — Scrolling text banner between sections
export default function MarqueeTicker() {
  const text1 = 'SIAPKAN DIRIMU';
  const text2 = 'BERSATU SUMATERA UTARA';

  // Repeat enough times to fill screen seamlessly
  const repeat = 8;

  return (
    <div className="relative overflow-hidden py-3 select-none" style={{ background: 'rgba(0,245,196,0.04)', borderTop: '1px solid rgba(0,245,196,0.12)', borderBottom: '1px solid rgba(0,245,196,0.12)' }}>
      {/* Row 1 — scroll left */}
      <div className="flex whitespace-nowrap mb-1" style={{ animation: 'marqueeLeft 30s linear infinite' }}>
        {[...Array(repeat)].map((_, i) => (
          <span key={i} className="font-display font-black text-lg md:text-2xl text-white tracking-widest mx-6">
            {text1} &nbsp;<span className="text-biolume/40">✦</span>&nbsp;
          </span>
        ))}
      </div>

      {/* Row 2 — scroll right (opposite direction) */}
      <div className="flex whitespace-nowrap" style={{ animation: 'marqueeRight 25s linear infinite' }}>
        {[...Array(repeat)].map((_, i) => (
          <span key={i} className="font-display font-black text-lg md:text-2xl text-white/80 tracking-widest mx-6">
            {text2} &nbsp;<span className="text-biolume/40">◆</span>&nbsp;
          </span>
        ))}
      </div>

      {/* Fade edges */}
      <div className="absolute inset-y-0 left-0 w-24 pointer-events-none" style={{ background: 'linear-gradient(to right, #020917, transparent)' }} />
      <div className="absolute inset-y-0 right-0 w-24 pointer-events-none" style={{ background: 'linear-gradient(to left, #020917, transparent)' }} />
    </div>
  );
}
