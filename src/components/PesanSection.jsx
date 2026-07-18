// PesanSection — Simplified to Card Link
import { motion } from 'framer-motion';
import { ExternalLink, MessageSquare } from 'lucide-react';
import { fadeUp, staggerContainer, viewport } from '../motion.js';

export default function PesanSection() {
  return (
    <section id="pesan" className="relative py-24 px-4 bg-gradient-to-b from-ocean-950 to-ocean-900">
      <div className="max-w-3xl mx-auto">
        <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={viewport}
          className="text-center mb-12">
          <motion.p variants={fadeUp} className="depth-badge mb-4 block">📬 Mission Amor</motion.p>
          <motion.h2 variants={fadeUp} className="section-title">Kirim Pesan</motion.h2>
          <motion.p variants={fadeUp} className="section-subtitle">
            Kirimkan pesan, doa, dan semangatmu untuk rekan seperjuangan di Ekspedisi Rakorda 🚀✨ 2026
          </motion.p>
        </motion.div>

        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={viewport}
          className="glass-card p-10 flex flex-col items-center text-center creature-card">
          <motion.div
            className="w-20 h-20 rounded-full bg-biolume/10 border border-biolume/30 flex items-center justify-center mb-6"
            animate={{ boxShadow: ['0 0 20px #00f5c440', '0 0 40px #00f5c470', '0 0 20px #00f5c440'] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            <MessageSquare className="w-10 h-10 text-biolume" />
          </motion.div>
          <h3 className="font-display font-bold text-2xl text-white mb-3">Kirim Armor Special</h3>
          <p className="text-ocean-100/70 text-sm font-body mb-8 max-w-md mx-auto leading-relaxed">
            Sampaikan apresiasi, kesan, dan harapan Anda selama mengikuti rangkaian kegiatan Rakorda BPS Provinsi Sumatera Utara 2026.
          </p>
          <motion.a
            href="https://padlet.com"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary px-8 py-3 text-sm"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.97 }}
          >
            <ExternalLink className="w-4 h-4 mr-2" />
            Buka formuli Armor
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
