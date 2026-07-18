import { useState, useEffect } from 'react';
import { Anchor, Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { href: '#hero', label: 'Home' },
  { href: '#crew', label: 'Peserta' },
  { href: '#venue', label: 'Lokasi' },
  { href: '#presensi', label: 'Absensi' },
  { href: '#sertifikat', label: 'Sertifikat' },
  { href: '#arsip', label: 'Arsip' },
  { href: '#video', label: 'Video' },
  { href: '#penginapan', label: 'Hotel' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 nav-glow ${scrolled ? 'bg-ocean-950/90 backdrop-blur-lg py-2' : 'bg-transparent py-4'
        }`}
    >
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-between">
        {/* Logo */}
        <a href="#hero" className="flex items-center gap-2 group">
          <div className="relative">
            <Anchor className="w-7 h-7 text-biolume group-hover:animate-spin transition-all duration-500" />
            <div className="absolute inset-0 bg-biolume rounded-full opacity-20 blur-md group-hover:opacity-40 transition-opacity" />
          </div>
          <span className="hidden sm:flex flex-col leading-tight">
            <span className="font-display text-xs font-semibold text-ocean-100/70 tracking-widest">Rapat Koordinasi Daerah</span>
            <span className="font-display text-sm font-bold text-biolume tracking-widest">Rakorda 2026</span>
          </span>
        </a>

        {/* Desktop nav */}
        <ul className="hidden lg:flex items-center gap-1">
          {NAV_LINKS.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="px-3 py-1.5 text-xs font-body font-medium text-ocean-100 hover:text-biolume hover:bg-biolume/10 rounded-full transition-all duration-200 tracking-wide"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Mobile toggle */}
        <button
          className="lg:hidden text-biolume p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="lg:hidden bg-ocean-950/95 backdrop-blur-lg border-t border-biolume/10 px-4 pb-4 pt-2">
          {NAV_LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setMenuOpen(false)}
              className="block py-2 text-sm text-ocean-100 hover:text-biolume transition-colors tracking-wide"
            >
              {l.label}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}
