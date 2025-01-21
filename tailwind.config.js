import Default from './layouts/default.vue';
import Login from './pages/login.vue';

/** @type {import('tailwindcss').Config} */
export default {
  content: [],
  theme: {
    extend: {
      fontFamily: {
        crimson: ['"Crimson Text"', 'serif'],
      },
      colors: {
        primaryBlue: '#0099FF',
        blau: {
          light: '0099FF',
          Default: '0099FF',
          dark: '0099FF'
        }
      }
    },
  },
  plugins: [],
}

