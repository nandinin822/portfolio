/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'monospace'],
      },
      colors: {
        void: '#050507',
        surface: '#0b0c12',
        card: '#11131d',
        border: 'rgba(255,255,255,0.08)',
        accent: '#7c5cff',
        cyan: '#22d3ee',
        emerald: '#10b981',
      },
    },
  },
  plugins: [],
};
