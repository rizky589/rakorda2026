// SertifikatSection — Framer Motion
import { motion } from 'framer-motion';
import { Award, ClipboardList } from 'lucide-react';
import { fadeUp, staggerContainer, cardVariant, viewport } from '../motion.js';

function CertBadge() {
  return (
    <motion.div
      animate={{ rotate: [0, 3, -3, 0], scale: [1, 1.05, 1] }}
      transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
    >
      <svg viewBox="0 0 120 120" className="w-32 h-32" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="badgeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00f5c4" />
            <stop offset="100%" stopColor="#0e9d7a" />
          </linearGradient>
        </defs>
        <circle cx="60" cy="60" r="54" fill="none" stroke="url(#badgeGrad)" strokeWidth="2" opacity="0.5" />
        <circle cx="60" cy="60" r="50" fill="none" stroke="#00f5c4" strokeWidth="1.5" strokeDasharray="8 4" opacity="0.4">
          <animateTransform attributeName="transform" type="rotate" from="0 60 60" to="360 60 60" dur="15s" repeatCount="indefinite" />
        </circle>
        <polygon points="60,10 72,38 104,38 80,58 89,86 60,68 31,86 40,58 16,38 48,38"
          fill="rgba(0,245,196,0.1)" stroke="#00f5c4" strokeWidth="1.5" />
        <text x="60" y="68" textAnchor="middle" fontSize="28" fill="#00f5c4">🏅</text>
        <circle cx="60" cy="60" r="54" fill="none" stroke="#00f5c4" strokeWidth="1" opacity="0.1">
          <animate attributeName="opacity" values="0.1;0.4;0.1" dur="3s" repeatCount="indefinite" />
        </circle>
      </svg>
    </motion.div>
  );
}

function ActionCard({ emoji, title, desc, buttons, variant }) {
  return (
    <motion.div variants={cardVariant} className="glass-card p-8 flex flex-col items-center text-center creature-card">
      <span className="text-5xl mb-6">{emoji}</span>
      <h3 className="font-display font-bold text-lg text-biolume mb-2">{title}</h3>
      <p className="text-ocean-100/70 text-sm font-body mb-6 leading-relaxed flex-grow">{desc}</p>
      <div className="flex flex-col gap-3 w-full mt-auto">
        {buttons.map((btn, i) => (
          <motion.a key={i} href={btn.href} target="_blank" rel="noopener noreferrer"
            className={variant === 'secondary' ? 'btn-secondary w-full justify-center text-xs' : 'btn-primary w-full justify-center text-xs'}
            whileHover={{ scale: 1.05, y: -2 }} whileTap={{ scale: 0.97 }}>
            {btn.label}
          </motion.a>
        ))}
      </div>
    </motion.div>
  );
}

export default function SertifikatSection() {
  return (
    <section id="sertifikat" className="relative py-24 px-4 bg-gradient-to-b from-ocean-900 to-ocean-950">
      <div className="max-w-5xl mx-auto">
        <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={viewport}
          className="text-center mb-6">
          <motion.p variants={fadeUp} className="depth-badge mb-4 block">🏅 Certificate</motion.p>
          <motion.h2 variants={fadeUp} className="section-title">Sertifikat & Evaluasi</motion.h2>
          <motion.p variants={fadeUp} className="section-subtitle">
            Unduh sertifikat kehadiran dan berikan masukan untuk kegiatan selanjutnya
          </motion.p>
        </motion.div>

        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={viewport}
          className="flex justify-center mb-12">
          <CertBadge />
        </motion.div>

        <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={viewport}
          className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <ActionCard emoji="📜" title="Unduh Sertifikat"
            desc="Pilih sertifikat yang ingin kamu unduh sesuai kategori."
            buttons={[
              { label: <><Award className="w-4 h-4 inline mr-1" />Sertifikat Tim Terbaik</>, href: "https://docs.google.com/forms/d/e/1FAIpQLSeUTPrb_qskA-b9GzaZQBMi9az7E1YsqYW2SU7K_iiSlZjeNQ/viewform" },
              { label: <><Award className="w-4 h-4 inline mr-1" />Sertifikat Peserta</>, href: "https://docs.google.com/forms/d/e/1FAIpQLSeUTPrb_qskA-b9GzaZQBMi9az7E1YsqYW2SU7K_iiSlZjeNQ/viewform" }
            ]} />
          <ActionCard emoji="📝" title="Formulir Evaluasi"
            desc="Klik tombol di bawah ini untuk mengisi evaluasi kegiatan."
            buttons={[
              { label: <><ClipboardList className="w-4 h-4 inline mr-1" />Isi Evaluasi</>, href: "https://docs.google.com/forms/d/e/1FAIpQLSeUTPrb_qskA-b9GzaZQBMi9az7E1YsqYW2SU7K_iiSlZjeNQ/viewform" }
            ]} variant="secondary" />
        </motion.div>
      </div>
    </section>
  );
}
