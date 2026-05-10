/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: {
          50: '#FFFEF7',
          100: '#FFF8E7',
          200: '#FFF0CC',
        },
        aura: {
          lavender: '#C4B5FD',
          mint: '#6EE7B7',
          gold: '#FCD34D',
          cyan: '#67E8F9',
          rose: '#FDA4AF',
        },
        guild: {
          dark: '#1C1A2E',
          mid: '#4A4580',
          light: '#8B87B8',
        },
      },
      fontFamily: {
        cinzel: ['"Cinzel Decorative"', 'serif'],
        dm: ['"DM Sans"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        glass: '0 8px 32px rgba(196, 181, 253, 0.2)',
        'glass-gold': '0 8px 32px rgba(252, 211, 77, 0.2)',
        'glass-mint': '0 8px 32px rgba(110, 231, 183, 0.2)',
        'glow-lavender': '0 0 24px rgba(196, 181, 253, 0.6)',
        'glow-gold': '0 0 24px rgba(252, 211, 77, 0.5)',
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        'float-slow': 'float 9s ease-in-out infinite',
        'pulse-soft': 'pulse-soft 3s ease-in-out infinite',
        shimmer: 'shimmer 2s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        'pulse-soft': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.6' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [],
};
