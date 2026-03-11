export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        ink:        '#0d0a07',
        'ink-soft': '#181210',
        'ink-muted':'#241a11',
        gold:       '#c9a84c',
        'gold-bright':'#e8c96a',
        'gold-dim': '#8a6f2e',
        parchment:  '#f5ede0',
        ember:      '#c0431a',
        stone:      '#6b5c4a',
        'stone-light':'#a8957e',
      },
      fontFamily: {
        display: ['Josefin Sans', 'sans-serif'],
        serif:   ['Cormorant Garamond', 'serif'],
        elegant: ['Playfair Display', 'serif'],
      },
    },
  },
  plugins: [],
};
