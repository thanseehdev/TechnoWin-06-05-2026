/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#B68D40',
          dark: '#8C6239',
          light: '#D4AF37',
        },
        secondary: {
          DEFAULT: '#111111',
          light: '#222222',
        },
        accent: '#F5E6BE',
      },
      fontFamily: {
        nunito: ['Nunito', 'sans-serif'],
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(135deg, #B68D40 0%, #8C6239 100%)',
      },
    },
  },
  plugins: [],
}
