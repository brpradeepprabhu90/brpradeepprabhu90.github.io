/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        obsidian: '#0B0F19',
        card: '#111827',
        borderDark: '#1F2937',
        cyanAccent: '#22D3EE',
        emeraldAccent: '#10B981',
      },
      boxShadow: {
        'glow-cyan': '0 0 25px -5px rgba(34, 211, 238, 0.22)',
        'glow-emerald': '0 0 25px -5px rgba(16, 185, 129, 0.22)',
      },
    },
  },
  plugins: [],
};
