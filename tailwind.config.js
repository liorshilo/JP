/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        navy: '#0B1220',
        charcoal: '#111827',
        accent: '#0d5b4c'
      },
      backgroundImage: {
        'gradient-card': 'linear-gradient(135deg,#0B1220 0%,#1e293b 60%,#0d5b4c 100%)',
        'gradient-soft': 'linear-gradient(135deg,#f8fafc 0%,#eef2f7 100%)'
      }
    }
  },
  plugins: []
};
