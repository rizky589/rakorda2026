// PenginapanSection — Framer Motion
import { motion } from 'framer-motion';
import { MapPin, Star, Users, Navigation } from 'lucide-react';
import { fadeUp, staggerContainer, cardVariant, viewport } from '../motion.js';

const HOTELS = [
  { nama: 'Mikie Holiday Resort & Hotel', bintang: 5, jarak: '0 km (Base Camp)', emoji: '🏨', warna: 'from-biolume/20 to-ocean-800/20', badge: 'UTAMA', badgeColor: 'bg-biolume text-ocean-950', link: 'https://www.google.com/maps/search/?api=1&query=Mikie+Holiday+Resort+Hotel+Berastagi' },
  { nama: 'Grand Mutiara Hotel Berastagi', bintang: 5, jarak: '1.2 km', emoji: '🌊', warna: 'from-blue-500/10 to-ocean-800/10', link: 'https://www.google.com/maps/search/?api=1&query=Grand+Mutiara+Hotel+Berastagi' },
  { nama: 'Hotel Sibayak Internasional', bintang: 5, jarak: '2.5 km', emoji: '🐠', warna: 'from-teal-500/10 to-ocean-800/10', link: 'https://www.google.com/maps/search/?api=1&query=Hotel+Sibayak+Internasional+Berastagi' },
  { nama: 'Hotel Uluna Berastagi', bintang: 5, jarak: '3.1 km', emoji: '💙', warna: 'from-indigo-500/10 to-ocean-800/10', link: 'https://www.google.com/maps/search/?api=1&query=Hotel+Uluna+Berastagi' },
  { nama: 'Sinabung Hills Berastagi', bintang: 5, jarak: '4.0 km', emoji: '🐚', warna: 'from-purple-500/10 to-ocean-800/10', link: 'https://www.google.com/maps/search/?api=1&query=Sinabung+Hills+Berastagi' },
];

function HotelCard({ hotel }) {
  return (
    <motion.div variants={cardVariant} className={`glass-card p-5 creature-card relative overflow-hidden`}>
      <div className={`absolute inset-0 bg-gradient-to-br ${hotel.warna} pointer-events-none`} />
      {hotel.badge && (
        <span className={`absolute top-3 right-3 text-xs font-display font-bold px-2 py-0.5 rounded-full ${hotel.badgeColor}`}>
          {hotel.badge}
        </span>
      )}
      <div className="relative z-10">
        <div className="flex items-center gap-3 mb-3">
          <span className="text-3xl">{hotel.emoji}</span>
          <div>
            <h3 className="font-display font-bold text-sm text-white">{hotel.nama}</h3>
            <div className="flex items-center gap-0.5 mt-0.5">
              {[...Array(hotel.bintang)].map((_, i) => <Star key={i} className="w-3 h-3 text-yellow-400 fill-yellow-400" />)}
              {[...Array(5 - hotel.bintang)].map((_, i) => <Star key={i} className="w-3 h-3 text-ocean-600/40" />)}
            </div>
          </div>
        </div>
        <div className="space-y-1.5 mb-4">
          <div className="flex items-center gap-2 text-xs text-ocean-100/60 font-body">
            <MapPin className="w-3 h-3 text-biolume flex-shrink-0" />
            <span>{hotel.jarak} dari Base Camp</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-ocean-100/60 font-body">
            <Users className="w-3 h-3 text-biolume flex-shrink-0" />
            <span>Wifi Gratis| {hotel.kuota} Breakfast</span>
          </div>
        </div>
        <motion.a href={hotel.link} target="_blank" rel="noopener noreferrer" className="btn-secondary text-xs w-full justify-center"
          whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
          <Navigation className="w-3 h-3" />Lihat Lokasi
        </motion.a>
      </div>
    </motion.div>
  );
}

export default function PenginapanSection() {
  return (
    <section id="penginapan" className="relative py-24 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={viewport}
          className="text-center mb-14">
          <motion.p variants={fadeUp} className="depth-badge mb-4 block">🚢 Base Camp Recommendations</motion.p>
          <motion.h2 variants={fadeUp} className="section-title">Alokasi Penginapan</motion.h2>
          <motion.p variants={fadeUp} className="section-subtitle">
            Pilihan hotel terbaik di sekitar lokasi kegiatan
          </motion.p>
        </motion.div>

        <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={viewport}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {HOTELS.map((hotel, i) => <HotelCard key={i} hotel={hotel} />)}
        </motion.div>

        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={viewport}
          className="mt-8 glass-card p-4 flex flex-wrap items-center gap-3">
          <span className="text-2xl">⚓</span>
          <p className="text-ocean-100/70 text-sm font-body flex-1">
            Peserta diharapkan memeriksa alokasi penginapan masing-masing.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
