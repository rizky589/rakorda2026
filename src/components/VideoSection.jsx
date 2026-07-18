// VideoSection — Framer Motion
import { motion } from 'framer-motion';
import { Play } from 'lucide-react';
import { fadeUp, staggerContainer, cardVariant, viewport } from '../motion.js';

export default function VideoSection() {
  return (
    <section id="video" className="relative py-24 px-4 bg-gradient-to-b from-ocean-950 to-ocean-900">
      <div className="max-w-4xl mx-auto">
        <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={viewport}
          className="text-center mb-14">
          <motion.p variants={fadeUp} className="depth-badge mb-4 block">🎬Cinema</motion.p>
          <motion.h2 variants={fadeUp} className="section-title">After Movie</motion.h2>
          <motion.p variants={fadeUp} className="section-subtitle">
            Dokumentasi video kegiatan Rakorda BPS Sumatera Utara
          </motion.p>
        </motion.div>

        <motion.div variants={cardVariant} initial="hidden" whileInView="visible" viewport={viewport}
          className="glass-card overflow-hidden">
          <div className="flex items-center gap-2 px-5 py-3 border-b border-biolume/10 bg-ocean-800/30">
            <div className="w-3 h-3 rounded-full bg-coral" />
            <div className="w-3 h-3 rounded-full bg-yellow-400" />
            <div className="w-3 h-3 rounded-full bg-biolume" />
            <span className="ml-2 font-display text-xs text-ocean-100/40 tracking-widest">
              EXPEDITION FOOTAGE — CLASSIFIED
            </span>
          </div>
          <div className="relative aspect-video bg-ocean-900">
            <iframe
              src="https://www.youtube.com/embed/892XCzQfRa4?start=1629"
              title="Highlight kegiatan dan momen terbaik selama pelaksanaan Rakorda"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="w-full h-full"
              style={{ border: 'none' }}
            />
          </div>
          <div className="px-5 py-4 flex flex-wrap items-center gap-4 border-t border-biolume/10 bg-ocean-800/20">
            <div className="flex items-center gap-2">
              <Play className="w-4 h-4 text-biolume" />
              <span className="text-ocean-100/60 text-xs font-body">Rakorda 2026 — Official After Movie</span>
            </div>
            <span className="ml-auto text-biolume/50 text-xs font-display tracking-widest">BPS PROVINSI SUMATERA UTARA</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
