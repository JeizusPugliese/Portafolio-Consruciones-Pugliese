/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: '1.25rem',
        md: '1.75rem',
        xl: '2rem',
      },
    },
    extend: {
      colors: {
        ink: {
          950: '#080b0f',
          900: '#0f1419',
          800: '#171d24',
          700: '#263241',
          600: '#4c5d72',
        },
        sand: {
          50: '#fcfaf6',
          100: '#f6f0e7',
          200: '#eadfce',
          300: '#d8c2a3',
          400: '#c2955a',
          500: '#a86f2f',
        },
      },
      fontFamily: {
        sans: ['Manrope', 'sans-serif'],
        serif: ['Cormorant Garamond', 'serif'],
      },
      boxShadow: {
        soft: '0 24px 70px rgba(15, 20, 25, 0.08)',
        panel: '0 24px 70px rgba(8, 11, 15, 0.24)',
        glow: '0 18px 40px rgba(168, 111, 47, 0.28)',
      },
      backgroundImage: {
        'hero-glow':
          'radial-gradient(circle at top left, rgba(194, 149, 90, 0.22), transparent 40%), radial-gradient(circle at bottom right, rgba(255, 255, 255, 0.08), transparent 35%)',
      },
      transitionTimingFunction: {
        premium: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
};
