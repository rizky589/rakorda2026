// Footer Section
import { Anchor, Instagram, Youtube, Mail, Phone } from 'lucide-react';

// Mini animated solar system → "Mini Underwater Ecosystem"
function UnderwaterEcosystem() {
  return (
    <div className="relative mx-auto mb-8" style={{ width: 200, height: 200 }}>
      {/* Center — coral */}
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-5xl" style={{ filter: 'drop-shadow(0 0 10px #00f5c4)' }}>🪸</span>
      </div>
      {/* Orbit 1 — fish */}
      <div
        className="absolute inset-0"
        style={{ animation: 'spin 6s linear infinite', transformOrigin: 'center' }}
      >
        <div style={{ position: 'absolute', top: '10px', left: '50%', transform: 'translateX(-50%)' }}>
          <span className="text-xl">🐠</span>
        </div>
      </div>
      {/* Orbit 2 — crab */}
      <div
        className="absolute inset-0"
        style={{ animation: 'spin 10s linear infinite reverse', transformOrigin: 'center' }}
      >
        <div style={{ position: 'absolute', bottom: '10px', right: '10px' }}>
          <span className="text-lg">🦀</span>
        </div>
      </div>
      {/* Orbit 3 — dolphin */}
      <div
        className="absolute inset-0"
        style={{ animation: 'spin 14s linear infinite', transformOrigin: 'center' }}
      >
        <div style={{ position: 'absolute', top: '50%', right: '0px', transform: 'translateY(-50%)' }}>
          <span className="text-xl">🐬</span>
        </div>
      </div>
      {/* Orbit rings */}
      {[70, 100, 130].map((r, i) => (
        <div
          key={i}
          className="absolute rounded-full border border-biolume/10"
          style={{
            width: r, height: r,
            top: `calc(50% - ${r / 2}px)`,
            left: `calc(50% - ${r / 2}px)`,
          }}
        />
      ))}

      <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="relative pt-24 pb-10 px-4 bg-gradient-to-b from-ocean-900 to-ocean-950 border-t border-biolume/10">
      {/* Wave divider at top */}
      <div className="absolute top-0 left-0 right-0 overflow-hidden" style={{ height: 60 }}>
        <svg viewBox="0 0 1440 60" preserveAspectRatio="none" className="w-full h-full">
          <path d="M0,0 C360,60 1080,0 1440,30 L1440,0 Z" fill="#020917" opacity="0.5" />
        </svg>
      </div>

      <div className="max-w-6xl mx-auto">
        {/* Ecosystem animation */}
        <UnderwaterEcosystem />



        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-12">
          {/* About */}
          <div>
            <h4 className="font-display text-xs text-biolume tracking-widest mb-4">TENTANG EKSPEDISI</h4>
            <p className="text-ocean-100/50 text-sm font-body leading-relaxed">
              Ekspedisi Samudra Raya adalah Rapat Koordinasi Daerah (Rakoorda) BPS Provinsi yang
              mengangkat tema kedalaman data dan inovasi statistik untuk kemajuan bangsa.
            </p>
          </div>

          {/* Navigasi */}
          <div>
            <h4 className="font-display text-xs text-biolume tracking-widest mb-4">NAVIGASI CEPAT</h4>
            <ul className="space-y-2">
              {[
                ['#crew', 'Peserta'],
                ['#venue', 'Home'],
                ['#presensi', 'Absensi'],
                ['#sertifikat', 'Sertifikat'],
                ['#arsip', 'Arsip'],
                ['#penginapan', 'Hotel'],
                ['#pesan', 'Video'],
                ['#pesan', 'Lokasi'],
              ].map(([href, label]) => (
                <li key={href}>
                  <a href={href} className="text-ocean-100/50 text-sm font-body hover:text-biolume transition-colors flex items-center gap-2">
                    <span className="text-biolume/30">›</span>{label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Kontak */}
          <div>
            <h4 className="font-display text-xs text-biolume tracking-widest mb-4">KONTAK MARKAS</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-sm font-body text-ocean-100/50">
                <Mail className="w-4 h-4 text-biolume mt-0.5 flex-shrink-0" />
                <span>bps1200@bps.go.id</span>
              </li>
              <li className="flex items-start gap-3 text-sm font-body text-ocean-100/50">
                <Phone className="w-4 h-4 text-biolume mt-0.5 flex-shrink-0" />
                <span>(061) 4538735</span>
              </li>
              <li className="flex items-start gap-3 text-sm font-body text-ocean-100/50">
                <Anchor className="w-4 h-4 text-biolume mt-0.5 flex-shrink-0" />
                <span>Jl. Asrama No.179, Medan, Sumatera Utara</span>
              </li>
            </ul>

            {/* Social */}
            <div className="flex items-center gap-3 mt-5">
              {[
                { icon: <Instagram className="w-4 h-4" />, href: '#', label: 'Instagram' },
                { icon: <Youtube className="w-4 h-4" />, href: '#', label: 'YouTube' },
              ].map((s, i) => (
                <a
                  key={i}
                  href={s.href}
                  aria-label={s.label}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full border border-biolume/30 flex items-center justify-center text-biolume/60 hover:text-biolume hover:border-biolume hover:bg-biolume/10 transition-all"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-biolume/10 pt-6 flex flex-wrap items-center justify-between gap-3">
          <p className="text-ocean-100/30 text-xs font-body">
            © 2026 BPS Provinsi Sumatera Utara · All Right Reserved
          </p>
          <p className="text-ocean-100/20 text-xs font-body">

          </p>
        </div>
      </div>
    </footer>
  );
}
