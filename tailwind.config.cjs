/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#FBF6EC',
        sand: {
          50: '#F7EFE0',
          100: '#F1E5CF',
          200: '#E6D7BE',
          300: '#D5C0A0',
        },
        sage: {
          100: '#EDF3EA',
          200: '#D7E6DA',
          300: '#B9D3C2',
          400: '#98BBA5',
          500: '#7FA48E',
          600: '#6A8E79',
          700: '#55705E',
        },
        bark: {
          400: '#9C8B7E',
          500: '#7D6C60',
          700: '#5E4E43',
          900: '#3F332B',
        },
        honey: '#F2CC72',
        clay: '#E8907F',
      },
    },
  },
  plugins: [],
};
