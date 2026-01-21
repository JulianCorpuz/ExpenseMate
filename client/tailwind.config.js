/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    screens: {
      'xs': '475px',
      'sm': '640px',
      'md': '768px',
      'lg': '1024px',
      'xl': '1280px',
      '2xl': '1536px',
    },
    extend: {
      colors: {
        binance: {
          bg: '#0B0E11',
          card: '#1E2329',
          hover: '#2B3139',
          border: '#2B3139',
          yellow: '#F0B90B',
          'yellow-dark': '#C99C0A',
          green: '#0ECB81',
          red: '#F6465D',
          gray: '#848E9C',
          'gray-light': '#B7BDC6',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
