/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './content/**/*.json'
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        brand: {
          dark: '#24313C',
          light: '#DCE4E1'
        },
        accent: {
          mint: '#CDE3DA'
        },
        text: {
          primary: '#1C1C1C',
          secondary: '#666666'
        },
        highlight: {
          gold: '#C59C51'
        },
        background: {
          DEFAULT: '#F8F6F3'
        }
      },
      boxShadow: {
        card: '0 2px 8px rgba(0,0,0,0.05)'
      },
      transitionTimingFunction: {
        'in-out': 'cubic-bezier(0.4, 0, 0.2, 1)'
      }
    }
  },
  plugins: []
};