/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      colors: {
        night: {
          950: '#070714',
          900: '#0c0c22',
          800: '#141433',
          700: '#1e1e4a',
        },
      },
      backgroundImage: {
        'brand-gradient': 'linear-gradient(135deg, #a855f7 0%, #3b82f6 55%, #22d3ee 100%)',
        'brand-soft': 'linear-gradient(135deg, rgba(168,85,247,0.16), rgba(59,130,246,0.12), rgba(34,211,238,0.14))',
        'hero-glow':
          'radial-gradient(ellipse 80% 60% at 50% -10%, rgba(168,85,247,0.35), transparent 60%), radial-gradient(ellipse 60% 50% at 80% 10%, rgba(34,211,238,0.22), transparent 55%)',
      },
      boxShadow: {
        glow: '0 0 24px rgba(139, 92, 246, 0.35)',
        'glow-cyan': '0 0 24px rgba(34, 211, 238, 0.3)',
        card: '0 8px 30px rgba(0, 0, 0, 0.45)',
      },
    },
  },
  plugins: [],
};
