// Arsip Section — "Brankas Samudra" — upgraded with Framer Motion AnimatePresence
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FileText, Image, BookOpen, Download } from 'lucide-react';
import { fadeUp, staggerContainer, cardVariant, viewport } from '../motion.js';

const TABS = [
  { id: 'paparan', label: 'Bahan Paparan', icon: <FileText className="w-4 h-4" /> },
  { id: 'foto', label: 'Dokumentasi', icon: <Image className="w-4 h-4" /> },
  { id: 'notulen', label: 'Notulensi', icon: <BookOpen className="w-4 h-4" /> },
];

const PAPARAN = [
  { judul: 'Pleno_Materi Kepala KPPG Medan pd pertemuan di BPS', file: 'PDF', ukuran: '4.2 MB' },
  { judul: 'Pleno_Evaluasi Susenas tahun 2025 revisi', file: 'PPT', ukuran: '6.8 MB' },
  { judul: 'Strategi Persiapan SENSUS EKONOMI 2026', file: 'PDF', ukuran: '3.1 MB' },
  { judul: 'MEMBANGUN MENTALITAS POSITIF UNTUK PERUBAHAN BESAR', file: 'PDF', ukuran: '2.7 MB' },
];

const NOTULENSI = [
  { judul: 'Notulensi Rakorda', tanggal: '24 Sep 2026', file: '#' },
  { judul: 'Resume Rakorda', tanggal: '24 Sep 2026', file: '#' },
  { judul: 'Notulensi Sesi Pleno Hari Kedua', tanggal: '25 Sep 2026', file: '#' },
  { judul: 'Kesimpulan & Tindak Lanjut', tanggal: '25 Sep 2026', file: '#' },
];

const FOTO_ALBUM = [
  { judul: 'Pembukaan Rakorda', count: 48 },
  { judul: 'Foto BPS Kako', count: 63 },
  { judul: 'DWP', count: 35 },
  { judul: 'Parade', count: 57 },
  { judul: 'Games', count: 44 },
];

const tabContentVariants = {
  hidden: { opacity: 0, x: 20 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.35, ease: 'easeOut' } },
  exit: { opacity: 0, x: -20, transition: { duration: 0.2 } },
};

function PaparanTab() {
  return (
    <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="space-y-3">
      {PAPARAN.map((item, i) => (
        <motion.div key={i} variants={cardVariant}
          className="glass-card-light p-4 flex items-center justify-between gap-4 hover:border-biolume/40 transition-all group">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-lg bg-biolume/10 border border-biolume/30 flex items-center justify-center flex-shrink-0">
              <FileText className="w-5 h-5 text-biolume" />
            </div>
            <div>
              <p className="text-white text-sm font-body font-semibold group-hover:text-biolume transition-colors">{item.judul}</p>
              <p className="text-ocean-100/50 text-xs font-body mt-0.5">{item.pemapar}</p>
            </div>
          </div>
          <div className="flex items-center gap-3 flex-shrink-0">
            <span className="text-ocean-100/40 text-xs hidden sm:block">{item.ukuran}</span>
            <a href={item.file} className="btn-primary text-xs px-3 py-1.5">
              <Download className="w-3 h-3" />Unduh
            </a>
          </div>
        </motion.div>
      ))}
    </motion.div>
  );
}

function FotoTab() {
  return (
    <motion.div variants={staggerContainer} initial="hidden" animate="visible"
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {FOTO_ALBUM.map((album, i) => (
        <motion.div key={i} variants={cardVariant}
          className="glass-card-light p-5 flex flex-col items-center text-center creature-card group cursor-pointer">
          <div className="w-full h-28 rounded-lg mb-4 overflow-hidden relative bg-gradient-to-br from-ocean-700 to-ocean-900">
            <div className="absolute inset-0 flex items-center justify-center text-4xl opacity-40">
              {['🐠', '🐙', '🦈', '🦑', '🐚'][i % 5]}
            </div>
            <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-biolume/0 via-biolume to-biolume/0 group-hover:opacity-100 opacity-40 transition-opacity" />
          </div>
          <p className="text-white text-sm font-body font-semibold group-hover:text-biolume transition-colors">{album.judul}</p>
          <p className="text-ocean-100/40 text-xs mt-1">{album.count} foto</p>
          <a href="#" className="mt-3 btn-secondary text-xs px-3 py-1.5">Lihat Album</a>
        </motion.div>
      ))}
    </motion.div>
  );
}

function NotulensiTab() {
  return (
    <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="space-y-3">
      {NOTULENSI.map((item, i) => (
        <motion.div key={i} variants={cardVariant}
          className="glass-card-light p-4 flex items-center justify-between gap-4 hover:border-biolume/40 transition-all group">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-lg bg-biolume/10 border border-biolume/30 flex items-center justify-center flex-shrink-0">
              <BookOpen className="w-5 h-5 text-biolume" />
            </div>
            <div>
              <p className="text-white text-sm font-body font-semibold group-hover:text-biolume transition-colors">{item.judul}</p>
              <p className="text-ocean-100/50 text-xs font-body mt-0.5">{item.tanggal}</p>
            </div>
          </div>
          <a href={item.file} className="btn-primary text-xs px-3 py-1.5 flex-shrink-0">
            <Download className="w-3 h-3" />Unduh
          </a>
        </motion.div>
      ))}
    </motion.div>
  );
}

export default function ArsipSection() {
  const [activeTab, setActiveTab] = useState('paparan');

  return (
    <section id="arsip" className="relative py-24 px-4">
      <div className="max-w-5xl mx-auto">
        {/* Title */}
        <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={viewport}
          className="text-center mb-14">
          <motion.p variants={fadeUp} className="depth-badge mb-4 block">📁 Archieve</motion.p>
          <motion.h2 variants={fadeUp} className="section-title">Arsip Kegiatan</motion.h2>
          <motion.p variants={fadeUp} className="section-subtitle">
            Dokumentasi lengkap seluruh kegiatan Rakorda

          </motion.p>
        </motion.div>

        {/* Tabs */}
        <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={viewport}
          className="flex flex-wrap justify-center gap-3 mb-8">
          {TABS.map((tab, i) => (
            <motion.button
              key={tab.id}
              variants={fadeUp}
              onClick={() => setActiveTab(tab.id)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-full border text-sm font-body font-medium transition-all duration-200 ${activeTab === tab.id
                ? 'tab-active'
                : 'border-ocean-600/50 text-ocean-100/70 hover:border-biolume/30 hover:text-ocean-100'
                }`}
            >
              {tab.icon}{tab.label}
            </motion.button>
          ))}
        </motion.div>

        {/* Tab content with AnimatePresence */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            variants={tabContentVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            {activeTab === 'paparan' && <PaparanTab />}
            {activeTab === 'foto' && <FotoTab />}
            {activeTab === 'notulen' && <NotulensiTab />}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
