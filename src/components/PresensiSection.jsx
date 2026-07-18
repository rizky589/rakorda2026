// PresensiSection — Framer Motion
import { motion } from 'framer-motion';
import { ClipboardCheck, Clock } from 'lucide-react';
import { fadeUp, staggerContainer, cardVariant, viewport } from '../motion.js';

function AbsenCard({ hari, tanggal, waktu, href }) {
  return (
    <motion.div variants={cardVariant} className="glass-card p-8 flex flex-col items-center text-center creature-card">
      <div className="relative w-24 h-24 mb-6">
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <circle cx="50" cy="50" r="42" fill="none" stroke="rgba(0,245,196,0.1)" strokeWidth="6" />
          <circle cx="50" cy="50" r="42" fill="none" stroke="#00f5c4" strokeWidth="6"
            strokeDasharray="264" strokeDashoffset="66" strokeLinecap="round"
            transform="rotate(-90 50 50)" style={{ filter: 'drop-shadow(0 0 8px #00f5c4)' }} />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <ClipboardCheck className="w-10 h-10 text-biolume" />
        </div>
      </div>
      <p className="depth-badge mb-3">{hari}</p>
      <h3 className="font-display font-bold text-xl text-white mb-1">{tanggal}</h3>
      <div className="flex items-center gap-2 text-ocean-100/60 text-sm font-body mb-6">
        <Clock className="w-4 h-4" /><span>{waktu}</span>
      </div>
      <motion.a href={href} target="_blank" rel="noopener noreferrer"
        className="btn-primary w-full justify-center"
        whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
        <ClipboardCheck className="w-4 h-4" />Log Kehadiran
      </motion.a>
    </motion.div>
  );
}

export default function PresensiSection() {
  return (
    <section id="presensi" className="relative py-24 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={viewport}
          className="text-center mb-14">
          <motion.p variants={fadeUp} className="depth-badge mb-4 block">📋 Link Presensi</motion.p>
          <motion.h2 variants={fadeUp} className="section-title">Presensi</motion.h2>
          <motion.p variants={fadeUp} className="section-subtitle">
            Pilih hari dan sesi untuk presensi kehadiran.
          </motion.p>
        </motion.div>

        <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={viewport}
          className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <AbsenCard hari="📅 HARI KE-1" tanggal="24 September 2026" waktu="08:00 – 09:00 WIB" href="#" />
          <AbsenCard hari="📅 HARI KE-2" tanggal="25 September 2026" waktu="08:00 – 09:00 WIB" href="#" />
        </motion.div>

        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={viewport}
          className="mt-8 p-4 rounded-xl border border-coral/30 bg-coral/5 text-center">
          <p className="text-coral-light text-sm font-body">
            ⚠️ Presensi hanya dapat dilakukan dalam rentang waktu yang ditentukan.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
