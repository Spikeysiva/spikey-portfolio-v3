/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index-react.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        canvas:      '#12130A',
        'deep-olive':'#1C1E10',
        'olive-dark':'#2B2E16',
        'olive-mid': '#4E521C',
        'border-ol': '#6D7226',
        lime:        '#D6E814',
        'lime-bright':'#E5F820',
        gold:        '#EAB816',
        amber:       '#B58709',
        cream:       '#EFE8C8',
        'cream-warm':'#E2D59B',
        ink:         '#111209',
        'ink-cream': '#F5F2E6',
        'ink-muted': '#B4B88E',
        'neon-pink': '#FF1E8E',
        'neon-purple':'#9B2CFF',
      },
      fontFamily: {
        pixel: ['Silkscreen', 'monospace'],
        sans:  ['Space Grotesk', 'sans-serif'],
        mono:  ['JetBrains Mono', 'monospace'],
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.5rem',
      },
    },
  },
  plugins: [],
};
