// Venue Section — upgraded with Framer Motion
import { motion } from 'framer-motion';
import { MapPin, Phone, Globe, Navigation } from 'lucide-react';
import { fadeUp, staggerContainer, slideLeft, slideRight, viewport } from '../motion.js';

function InfoRow({ icon, text }) {
  return (
    <div className="flex items-start gap-3 py-3 border-b border-biolume/10 last:border-0">
      <div className="text-biolume mt-0.5 flex-shrink-0">{icon}</div>
      <span className="text-ocean-100/80 text-sm font-body leading-relaxed">{text}</span>
    </div>
  );
}

export default function VenueSection() {
  return (
    <section id="venue" className="relative py-24 px-4 bg-gradient-to-b from-ocean-950 to-ocean-900">
      <div className="max-w-6xl mx-auto">
        {/* Title */}
        <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={viewport}
          className="text-center mb-14">
          <motion.p variants={fadeUp} className="depth-badge mb-4 block">🗺️ Landing Coordinates</motion.p>
          <motion.h2 variants={fadeUp} className="section-title">Lokasi Kegiatan</motion.h2>
          <motion.p variants={fadeUp} className="section-subtitle">
            Venue pelaksanaan Rakorda BPS Sumatera Utara di Kabupaten Karo
          </motion.p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          {/* Map card — slide from left */}
          <motion.div variants={slideLeft} initial="hidden" whileInView="visible" viewport={viewport}
            className="glass-card overflow-hidden">
            <div className="relative h-72 bg-ocean-800/60 flex items-center justify-center overflow-hidden">
              <div className="absolute inset-0 flex items-center justify-center">
                {[1, 2, 3, 4].map(i => (
                  <div key={i} className="absolute rounded-full border border-biolume/20"
                    style={{
                      width: `${i * 80}px`, height: `${i * 80}px`,
                      animation: `sonarPing 2.5s ease-out ${(i - 1) * 0.7}s infinite`
                    }} />
                ))}
                {[...Array(6)].map((_, i) => (
                  <div key={`h${i}`} className="absolute w-full border-t border-biolume/5" style={{ top: `${i * 20}%` }} />
                ))}
                {[...Array(6)].map((_, i) => (
                  <div key={`v${i}`} className="absolute h-full border-l border-biolume/5" style={{ left: `${i * 20}%` }} />
                ))}
              </div>
              <div className="relative z-10 flex flex-col items-center">
                <motion.div
                  animate={{ y: [0, -12, 0] }}
                  transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                  className="w-16 h-16 rounded-full bg-biolume/20 border-2 border-biolume flex items-center justify-center"
                >
                  <MapPin className="w-8 h-8 text-biolume" />
                </motion.div>
                <div className="mt-3 glass-card px-4 py-2 text-center">
                  <p className="font-display text-xs text-biolume font-bold">Mikie Holiday Resort & Hotel</p>
                  <p className="text-ocean-100/60 text-xs font-body mt-1">Berastagi, Sumatera Utara</p>
                </div>
              </div>
            </div>
            <div className="p-6">
              <motion.a href="https://www.google.com/maps/place/Mikie+Holiday+Resort/@3.2016041,98.5226031,17z/data=!4m9!3m8!1s0x3031028adff333f9:0x409bcb36163036b6!5m2!4m1!1i2!8m2!3d3.2016041!4d98.525178!16s%2Fg%2F11btvg8f2j?entry=ttu&g_ep=EgoyMDI2MDcxNS4wIKXMDSoASAFQAw%3D%3D" target="_blank" rel="noopener noreferrer"
                className="btn-primary w-full justify-center"
                whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                <Navigation className="w-4 h-4" />Buka di Maps
              </motion.a>
            </div>
          </motion.div>

          {/* Detail card — slide from right */}
          <motion.div variants={slideRight} initial="hidden" whileInView="visible" viewport={viewport}
            className="glass-card p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-full bg-biolume/10 border border-biolume/40 flex items-center justify-center">
                <span className="text-xl">🏨</span>
              </div>
              <div>
                <h3 className="font-display font-bold text-biolume text-base">Mikie Holiday Resort & Hotel</h3>
                <p className="text-ocean-100/50 text-xs font-body">★★★★</p>
              </div>
            </div>
            <InfoRow icon={<MapPin className="w-4 h-4" />} text="Jl. Jamin Ginting, Sempajaya, Kec. Berastagi, Kabupaten Karo, Sumatera Utara 22152" />
            <InfoRow icon={<Phone className="w-4 h-4" />} text="(0628) 91650" />
            <InfoRow icon={<Globe className="w-4 h-4" />} text="http://www.mikieholiday.com/" />
            <div className="mt-6 p-4 bg-biolume/5 rounded-xl border border-biolume/20">
              <p className="font-display text-xs text-biolume font-bold mb-2">⚓ Informasi</p>
              <p className="text-ocean-100/80 text-sm font-body leading-relaxed text-justify">
                Hotel santai yang dikelilingi taman indah ini terletak di sebelah taman hiburan Mikie Funland, serta berjarak 2 km dari Gunung Sibayak dan 4 km dari Taman Alam Lumbini.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
