/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#0A0A0C',
        graphite: '#141418',
        graphite2: '#1B1B21',
        amber: {
          light: '#FFD469',
          DEFAULT: '#FFB21A',
          dark: '#B57700',
        },
      },
      fontFamily: {
        display: ['"Chakra Petch"', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 10px 30px -8px rgba(0,0,0,.6)',
        glow: '0 0 60px rgba(255,178,26,.12)',
        glowStrong: '0 0 90px rgba(255,178,26,.25)',
      },
    },
  },
  plugins: [],
};
