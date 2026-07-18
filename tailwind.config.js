/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ocean: {
          950: '#020917',
          900: '#030f1f',
          800: '#051626',
          700: '#071f35',
          600: '#0a2d4d',
          500: '#0e3d6a',
          400: '#1a5c9a',
          300: '#2a80c8',
          200: '#4ea8e8',
          100: '#8dd0f8',
          50:  '#d0eeff',
        },
        biolume: {
          DEFAULT: '#00f5c4',
          dim:     '#00c99f',
          glow:    '#7fffd4',
        },
        coral: {
          DEFAULT: '#ff6b6b',
          light:   '#ff9999',
        },
        sand:  '#e8d5b0',
        kelp:  '#2d7a3a',
      },
      fontFamily: {
        display: ['"Orbitron"', 'sans-serif'],
        body:    ['"Exo 2"', 'sans-serif'],
      },
      animation: {
        'float':        'float 6s ease-in-out infinite',
        'float-slow':   'float 10s ease-in-out infinite',
        'bubble-rise':  'bubbleRise 8s linear infinite',
        'sway':         'sway 4s ease-in-out infinite',
        'pulse-glow':   'pulseGlow 3s ease-in-out infinite',
        'swim':         'swim 12s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':       { transform: 'translateY(-20px)' },
        },
        bubbleRise: {
          '0%':   { transform: 'translateY(100vh) scale(0)', opacity: '0' },
          '10%':  { opacity: '0.6' },
          '90%':  { opacity: '0.3' },
          '100%': { transform: 'translateY(-100px) scale(1.2)', opacity: '0' },
        },
        sway: {
          '0%, 100%': { transform: 'rotate(-8deg)' },
          '50%':       { transform: 'rotate(8deg)' },
        },
        pulseGlow: {
          '0%, 100%': { boxShadow: '0 0 20px #00f5c4, 0 0 40px #00f5c440' },
          '50%':       { boxShadow: '0 0 40px #00f5c4, 0 0 80px #00f5c460' },
        },
        swim: {
          '0%':   { transform: 'translateX(-200px)' },
          '100%': { transform: 'translateX(calc(100vw + 200px))' },
        },
      },
    },
  },
  plugins: [],
}
