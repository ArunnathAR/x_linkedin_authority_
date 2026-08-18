module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        bg: '#0a0a0b',
        surface: '#131315',
        'surface-2': '#1a1a1d',
        border: 'rgba(255,255,255,0.09)',
        'border-strong': 'rgba(255,255,255,0.16)',
        text: '#f3f2ee',
        muted: '#9a988f',
        'muted-2': '#6f6d65',
        accent: '#ffb300',
        'accent-dim': '#7a5a00',
        'accent-ink': '#1a1200',
      },
      fontFamily: {
        mono: '"SF Mono", "Cascadia Code", Consolas, "Courier New", monospace',
        sans: '-apple-system, BlinkMacSystemFont, "Segoe UI", "Helvetica Neue", Arial, sans-serif',
      },
      borderRadius: {
        DEFAULT: '14px',
      },
    },
  },
  plugins: [],
};
