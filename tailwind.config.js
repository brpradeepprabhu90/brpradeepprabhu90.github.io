/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['"Space Grotesk"', '"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        serif: ['"Instrument Serif"', 'Georgia', 'serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        obsidian: '#050811',
        surface: '#0C111E',
        card: '#111827',
        borderDark: '#1F2937',
        cyanAccent: '#22D3EE',
        emeraldAccent: '#10B981',
      },
      boxShadow: {
        'glow-cyan': '0 0 32px -6px rgba(34, 211, 238, 0.28)',
        'glow-emerald': '0 0 32px -6px rgba(16, 185, 129, 0.28)',
      },
    },
  },
  plugins: [],
};
