/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        slateTeal: '#335C67',
        vanillaCustard: '#FFF3B0',
        custardPaper: '#FFFDF2',
        custardWarm: '#FFF8D6',
        honeyBronze: '#E09F3E',
        brownRed: '#9E2A2B',
        blackCherry: '#540B0E',
        whatsapp: '#25D366',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        telugu: ['"Noto Sans Telugu"', 'sans-serif'],
      },
      boxShadow: {
        editorial: '0 24px 60px -15px rgba(84, 11, 14, 0.14)',
        editorialDark: '0 28px 70px -12px rgba(40, 5, 7, 0.55)',
        brassGlow: '0 10px 30px -6px rgba(224, 159, 62, 0.42)',
      },
    },
  },
  plugins: [],
};
