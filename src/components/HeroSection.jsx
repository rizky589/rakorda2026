// Hero Section — "Command Center Samudra" with Framer Motion parallax
import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ChevronDown, Navigation2 } from 'lucide-react';

// Inline SVG Submarine
function SubmarineSVG() {
  return (
    <svg viewBox="0 0 320 160" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      <defs>
        <filter id="glow">
          <feGaussianBlur stdDeviation="4" result="coloredBlur" />
          <feMerge><feMergeNode in="coloredBlur" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
        <linearGradient id="subGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#1a5c9a" />
          <stop offset="100%" stopColor="#051626" />
        </linearGradient>
        <radialGradient id="portLight" cx="50%" cy="50%">
          <stop offset="0%" stopColor="#00f5c4" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#00f5c4" stopOpacity="0" />
        </radialGradient>
      </defs>
      {/* Propeller */}
      <g transform="translate(18,80)" filter="url(#glow)">
        <ellipse cx="0" cy="-18" rx="5" ry="14" fill="#00c99f" opacity="0.8">
          <animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="0.5s" repeatCount="indefinite" />
        </ellipse>
        <ellipse cx="0" cy="18" rx="5" ry="14" fill="#00c99f" opacity="0.8">
          <animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="0.5s" repeatCount="indefinite" />
        </ellipse>
        <circle cx="0" cy="0" r="6" fill="#0e3d6a" />
      </g>
      {/* Main hull */}
      <ellipse cx="160" cy="90" rx="130" ry="38" fill="url(#subGrad)" stroke="#1a5c9a" strokeWidth="2" filter="url(#glow)" />
      {/* Hull highlight */}
      <ellipse cx="155" cy="78" rx="100" ry="12" fill="rgba(78,168,232,0.15)" />
      {/* Conning tower */}
      <rect x="120" y="52" width="65" height="38" rx="12" fill="#0a2d4d" stroke="#1a5c9a" strokeWidth="1.5" />
      <rect x="128" y="45" width="48" height="18" rx="8" fill="#071f35" stroke="#1a5c9a" strokeWidth="1" />
      {/* Periscope */}
      <rect x="145" y="20" width="6" height="30" rx="3" fill="#0e3d6a" stroke="#2a80c8" strokeWidth="1" />
      <rect x="141" y="18" width="14" height="6" rx="3" fill="#0e3d6a" stroke="#2a80c8" strokeWidth="1" />
      <circle cx="148" cy="18" r="4" fill="#00f5c4" opacity="0.9">
        <animate attributeName="opacity" values="0.9;0.2;0.9" dur="1.5s" repeatCount="indefinite" />
      </circle>
      {/* Portholes */}
      {[90, 130, 170, 210].map((cx, i) => (
        <g key={i}>
          <circle cx={cx} cy="90" r="10" fill="#051626" stroke="#2a80c8" strokeWidth="1.5" />
          <circle cx={cx} cy="90" r="7" fill="url(#portLight)" opacity={i % 2 === 0 ? 0.9 : 0.5} />
          {i % 2 === 0 && (
            <circle cx={cx} cy="90" r="7" fill="#00f5c4" opacity="0.1">
              <animate attributeName="opacity" values="0.1;0.5;0.1" dur="2s" begin={`${i * 0.5}s`} repeatCount="indefinite" />
            </circle>
          )}
        </g>
      ))}
      {/* Rudder fins */}
      <polygon points="30,90 10,70 10,110" fill="#071f35" stroke="#1a5c9a" strokeWidth="1" />
      <polygon points="30,90 10,74 25,74" fill="#0a2d4d" />
      <polygon points="30,90 10,106 25,106" fill="#0a2d4d" />
      {/* Front nose */}
      <ellipse cx="290" cy="90" rx="15" ry="28" fill="#0e3d6a" stroke="#2a80c8" strokeWidth="1.5" />
      {/* Front light beam */}
      <ellipse cx="310" cy="90" rx="30" ry="15" fill="#00f5c4" opacity="0.12">
        <animate attributeName="opacity" values="0.12;0.25;0.12" dur="2s" repeatCount="indefinite" />
      </ellipse>
      {/* Sonar waves */}
      <ellipse cx="310" cy="90" rx="25" ry="12" fill="none" stroke="#00f5c4" strokeWidth="1" opacity="0.5">
        <animate attributeName="rx" values="25;50" dur="2s" repeatCount="indefinite" />
        <animate attributeName="ry" values="12;24" dur="2s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="0.5;0" dur="2s" repeatCount="indefinite" />
      </ellipse>
      <ellipse cx="310" cy="90" rx="25" ry="12" fill="none" stroke="#00f5c4" strokeWidth="1" opacity="0.3">
        <animate attributeName="rx" values="25;50" dur="2s" begin="0.7s" repeatCount="indefinite" />
        <animate attributeName="ry" values="12;24" dur="2s" begin="0.7s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="0.3;0" dur="2s" begin="0.7s" repeatCount="indefinite" />
      </ellipse>
      {/* Bubble trail */}
      {[0, 1, 2, 3, 4].map((i) => (
        <circle key={i} cx={40 - i * 8} cy={80 + (i % 2 === 0 ? -10 : 10)} r={3 + i} fill="none" stroke="#4ea8e8" strokeWidth="1" opacity={0.4 - i * 0.06}>
          <animate attributeName="cy" values={`${80 + (i % 2 === 0 ? -10 : 10)};${70 + (i % 2 === 0 ? -10 : 10)}`} dur={`${1 + i * 0.3}s`} repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.4;0" dur={`${1 + i * 0.3}s`} repeatCount="indefinite" />
        </circle>
      ))}
    </svg>
  );
}

function SonarRings() {
  return (
    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
      {[1, 2, 3].map((i) => (
        <div key={i} className="absolute rounded-full border border-biolume/30 sonar-ring"
          style={{ width: `${i * 120}px`, height: `${i * 120}px`, animationDelay: `${(i - 1) * 0.8}s` }}
        />
      ))}
    </div>
  );
}

function Jellyfish({ top, left, size = 60, delay = 0 }) {
  return (
    <motion.div
      className="absolute pointer-events-none opacity-40"
      style={{ top, left, width: size }}
      animate={{ y: [0, -25, 0], rotate: [-5, 5, -5] }}
      transition={{ duration: 5 + delay, repeat: Infinity, ease: 'easeInOut', delay }}
    >
      <svg viewBox="0 0 80 100" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <radialGradient id={`jg${delay}`} cx="50%" cy="40%">
            <stop offset="0%" stopColor="#7fffd4" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#00c9ff" stopOpacity="0.2" />
          </radialGradient>
        </defs>
        <ellipse cx="40" cy="35" rx="30" ry="25" fill={`url(#jg${delay})`} stroke="#00f5c4" strokeWidth="0.5" />
        {[20, 28, 36, 44, 52, 60].map((x, i) => (
          <path key={i} d={`M${x},55 Q${x - 5 + i},${75 + i * 3} ${x + 2},${90 + i * 2}`}
            stroke="#00f5c4" strokeWidth="0.8" fill="none" opacity="0.5" />
        ))}
      </svg>
    </motion.div>
  );
}

// Framer Motion variants
const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
};
const stagger = {
  visible: { transition: { staggerChildren: 0.15 } },
};

export default function HeroSection() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end start'] });

  // Parallax transforms
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '40%']);
  const subY = useTransform(scrollYProgress, [0, 1], ['0px', '80px']);
  const titleY = useTransform(scrollYProgress, [0, 1], ['0px', '60px']);
  const opacityFade = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  return (
    <section ref={sectionRef} id="hero" className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">
      {/* Parallax deep ocean gradient */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{ y: bgY, background: 'linear-gradient(to bottom, #020917 0%, rgba(5,22,38,0.85) 60%, rgba(10,45,77,0.5) 100%)' }}
      />

      {/* Depth stripes — parallax subtle */}
      <motion.div className="absolute inset-0 pointer-events-none" style={{ y: useTransform(scrollYProgress, [0, 1], ['0%', '20%']) }}>
        {[...Array(8)].map((_, i) => (
          <div key={i} className="absolute w-full" style={{ top: `${i * 12.5}%`, height: '1px', background: `rgba(0,245,196,${0.03 - i * 0.003})` }} />
        ))}
      </motion.div>

      {/* Jellyfish — parallax different speed */}
      <motion.div className="absolute inset-0 pointer-events-none" style={{ y: useTransform(scrollYProgress, [0, 1], ['0%', '25%']) }}>
        <Jellyfish top="15%" left="5%" size={70} delay={0} />
        <Jellyfish top="25%" left="88%" size={50} delay={1.5} />
        <Jellyfish top="60%" left="3%" size={40} delay={2.8} />
        <Jellyfish top="70%" left="92%" size={60} delay={0.5} />
      </motion.div>

      {/* Light rays from top */}
      <div className="absolute top-0 left-0 w-full h-96 bg-gradient-to-b from-ocean-300/10 to-transparent mix-blend-overlay pointer-events-none" />

      {/* Background Submarine */}
      <motion.div
        className="absolute inset-0 flex items-center justify-center z-0 pointer-events-none opacity-30"
        style={{ y: subY }}
      >
        <div className="relative flex items-center justify-center w-[800px] h-[400px] mt-32 md:mt-48">
          <SonarRings />
          <div className="relative z-10 scale-[2] md:scale-[3] lg:scale-[4]">
            <SubmarineSVG />
          </div>
        </div>
      </motion.div>

      {/* Main content */}
      <motion.div
        className="relative z-10 text-center px-4 max-w-5xl mx-auto"
        style={{ y: titleY, opacity: opacityFade }}
        variants={stagger}
        initial="hidden"
        animate="visible"
      >

        {/* Title */}
        <motion.h1 variants={fadeUp} className="font-display font-black text-4xl md:text-6xl lg:text-7xl leading-tight mb-4 relative z-20">
          <span className="block text-white">RAPAT KOORDINASI DAERAH</span>
          <span className="block biolume-text" style={{ textShadow: '0 0 60px #00f5c4' }}>
            RAKORDA
          </span>
          <span className="block biolume-text text-lg md:text-2xl lg:text-3xl whitespace-nowrap" style={{ textShadow: '0 0 40px #00f5c4' }}>
            BPS SE-PROVINSI SUMATERA UTARA
          </span>
          <span className="block text-ocean-100 text-4xl md:text-8xl font-semibold mt-2 font-body">
            2026
          </span>
        </motion.h1>

        {/* Tagline */}
        <motion.p variants={fadeUp} className="block text-ocean-100/90 text-lg md:text-3xl font-body font-light mb-2 max-w-2xl mx-auto relative z-20">
          Rapat Evaluasi Sensus Ekonomi 2026
        </motion.p>
        <motion.p variants={fadeUp} className="text-biolume/60 text-sm tracking-widest mb-10 font-body relative z-20 font-semibold">
          Brastagi · 24–26 SEPTEMBER 2026
        </motion.p>


      </motion.div>

      {/* Scroll indicator */}
      <motion.a
        href="#crew"
        style={{ opacity: opacityFade }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-biolume/50 hover:text-biolume transition-colors animate-bounce"
      >
        <span className="text-xs font-body tracking-widest"></span>
        <ChevronDown className="w-5 h-5" />
      </motion.a>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-ocean-950 to-transparent pointer-events-none" />
    </section>
  );
}
