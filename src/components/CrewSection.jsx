// Crew Section — with modal popup saat klik tombol
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FileText, Users, X, ExternalLink, Download, Info, LayoutList } from 'lucide-react';
import { fadeUp, staggerContainer, cardVariant, viewport } from '../motion.js';

// ── Data modal per card ─────────────────────────────────────────────────────
const MODAL_DATA = {
  surat: {
    icon: '📜',
    title: 'Surat Pemanggilan',
    subtitle: 'Undangan resmi untuk peserta Rakorda BPS Sumatera Utara',
    files: [
      { nama: 'Surat Pemanggilan Peserta', tipe: 'link', tanggal: '1 Nov 2026', href: 'https://drive.google.com/file/d/1g05fpjbhMEUftJdYaODJ975ctPald-Qs/view' },
    ],
    info: 'Untuk informasi lebih lanjut, silakan hubungi panitia atau cek email konfirmasi Anda.',
  },
  peserta: {
    icon: '🗀',
    title: 'Daftar Peserta',
    subtitle: 'Daftar lengkap peserta dari seluruh kabupaten/kota Sumatera Utara',
    files: [
      { nama: 'Daftar Peserta Rakorda 2026', tipe: 'xlsx', tanggal: '5 Nov 2026', href: 'https://drive.google.com/file/d/1g05fpjbhMEUftJdYaODJ975ctPald-Qs/view' },
      { nama: 'Rekap Per Satker', tipe: 'pdf', tanggal: '5 Nov 2026', href: 'https://drive.google.com/file/d/1g05fpjbhMEUftJdYaODJ975ctPald-Qs/view' },
    ],
    info: 'Pastikan nama dan satuan kerja Anda sudah tercantum. Hubungi panitia jika ada kesalahan data.',
  },
  alokasi: {
    icon: '🏨',
    title: 'Alokasi Peserta',
    subtitle: 'Pembagian kelompok dan penginapan untuk seluruh peserta Rakorda 2026',
    files: [
      { nama: 'Alokasi Kelompok Diskusi', tipe: 'pdf', tanggal: '6 Nov 2026', href: 'https://drive.google.com/file/d/1g05fpjbhMEUftJdYaODJ975ctPald-Qs/view' },
      { nama: 'Alokasi Kamar Hotel', tipe: 'xlsx', tanggal: '6 Nov 2026', href: 'https://drive.google.com/file/d/1g05fpjbhMEUftJdYaODJ975ctPald-Qs/view' },
    ],
    info: 'Alokasi bersifat final. Perubahan hanya dapat dilakukan melalui koordinasi dengan panitia.',
  },
};

// ── Modal Component ─────────────────────────────────────────────────────────
function Modal({ data, onClose }) {
  return (
    <motion.div
      className="fixed inset-0 z-[100] flex items-center justify-center px-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      {/* Backdrop */}
      <motion.div
        className="absolute inset-0 bg-ocean-950/80 backdrop-blur-sm"
        onClick={onClose}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      />

      {/* Modal box */}
      <motion.div
        className="relative z-10 w-full max-w-md"
        initial={{ opacity: 0, scale: 0.92, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.92, y: 20 }}
        transition={{ type: 'spring', damping: 22, stiffness: 300 }}
      >
        <div className="glass-card overflow-hidden" style={{ border: '1px solid rgba(0,245,196,0.25)' }}>

          {/* ── Header ── */}
          <div className="flex items-start gap-4 p-5 border-b border-biolume/10">
            <div className="w-12 h-12 rounded-xl bg-biolume/10 border border-biolume/30 flex items-center justify-center flex-shrink-0 text-2xl">
              {data.icon}
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="font-display font-bold text-white text-base leading-tight">{data.title}</h3>
              <p className="text-biolume/70 text-xs font-body mt-1 leading-relaxed">{data.subtitle}</p>
            </div>
            <button
              onClick={onClose}
              className="flex-shrink-0 w-8 h-8 rounded-full border border-biolume/20 flex items-center justify-center text-ocean-100/50 hover:text-biolume hover:border-biolume/50 transition-all"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* ── File list ── */}
          <div className="p-5 space-y-3">
            {data.files.map((file, i) => (
              <div key={i} className="glass-card-light p-4 flex items-center justify-between gap-4">
                <div>
                  <p className="text-white text-sm font-body font-semibold">{file.nama}</p>
                  <p className="text-biolume/50 text-xs font-body mt-0.5">
                    {file.tipe} &nbsp;•&nbsp; {file.tanggal}
                  </p>
                </div>
                <motion.a
                  href={file.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary text-xs px-4 py-2 flex-shrink-0"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.97 }}
                >
                  <ExternalLink className="w-3 h-3" />
                  Buka
                </motion.a>
              </div>
            ))}
          </div>

          {/* ── Info note ── */}
          <div className="mx-5 mb-5 p-4 rounded-xl bg-biolume/5 border border-biolume/15 flex items-start gap-3">
            <span className="text-base flex-shrink-0">💡</span>
            <p className="text-ocean-100/60 text-xs font-body leading-relaxed">{data.info}</p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

// ── Crew Card ───────────────────────────────────────────────────────────────
function CrewCard({ icon, title, desc, btnLabel, onBtnClick }) {
  return (
    <motion.div variants={cardVariant} className="glass-card p-8 flex flex-col items-center text-center creature-card">
      <motion.div
        className="w-20 h-20 rounded-full bg-ocean-700/50 border border-biolume/30 flex items-center justify-center mb-6"
        animate={{ boxShadow: ['0 0 20px #00f5c440', '0 0 40px #00f5c470', '0 0 20px #00f5c440'] }}
        transition={{ duration: 3, repeat: Infinity }}
      >
        <span className="text-4xl">{icon}</span>
      </motion.div>
      <h3 className="font-display font-bold text-lg text-biolume mb-2">{title}</h3>
      <p className="text-ocean-100/70 text-sm font-body mb-6 leading-relaxed">{desc}</p>
      <motion.button
        onClick={onBtnClick}
        className="btn-primary text-xs"
        whileHover={{ scale: 1.05, y: -2 }}
        whileTap={{ scale: 0.97 }}
      >
        {btnLabel}
      </motion.button>
    </motion.div>
  );
}

// ── Section ─────────────────────────────────────────────────────────────────
export default function CrewSection() {
  const [activeModal, setActiveModal] = useState(null); // 'surat' | 'peserta' | 'alokasi' | null

  return (
    <section id="crew" className="relative py-24 px-4">
      <div className="wave-divider -mt-20 mb-12">
        <svg viewBox="0 0 1440 80" preserveAspectRatio="none">
          <path d="M0,40 C360,80 1080,0 1440,40 L1440,80 L0,80 Z" fill="#020917" />
        </svg>
      </div>

      <div className="max-w-5xl mx-auto">
        <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={viewport}
          className="text-center mb-14">
          <motion.p variants={fadeUp} className="depth-badge block mb-4">⚓ Peserta Command Center</motion.p>
          <motion.h2 variants={fadeUp} className="section-title">Kelengkapan Peserta</motion.h2>
          <motion.p variants={fadeUp} className="section-subtitle">
            Akses informasi lengkap mengenai kepesertaan Rakorda
          </motion.p>
        </motion.div>

        <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={viewport}
          className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <CrewCard
            icon="📜"
            title="Surat Pemanggilan"
            desc="Undangan resmi untuk peserta Rakorda BPS Sumatera Utara"
            btnLabel={<><FileText className="w-4 h-4 inline mr-1" />Unduh Surat</>}
            onBtnClick={() => setActiveModal('surat')}
          />
          <CrewCard
            icon="🗀"
            title="Daftar Peserta"
            desc="Daftar lengkap peserta dari seluruh kabupaten/kota."
            btnLabel={<><Users className="w-4 h-4 inline mr-1" />Lihat Daftar</>}
            onBtnClick={() => setActiveModal('peserta')}
          />
          <CrewCard
            icon="🗀"
            title="Alokasi"
            desc="Pembagian kelompok dan penginapan untuk seluruh peserta Rakorda 2026."
            btnLabel={<><LayoutList className="w-4 h-4 inline mr-1" />Lihat Alokasi</>}
            onBtnClick={() => setActiveModal('alokasi')}
          />
        </motion.div>
      </div>

      {/* ── Modal portal ── */}
      <AnimatePresence>
        {activeModal && (
          <Modal
            key={activeModal}
            data={MODAL_DATA[activeModal]}
            onClose={() => setActiveModal(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
