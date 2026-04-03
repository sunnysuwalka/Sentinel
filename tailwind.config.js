/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors:{
        primary: '#ffffff',
        secondary: '#0d1b2a',
        greenclr: '#90EE90'
      },
    fontFamily: {
      jakarta: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      inter: ['"Inter"', 'system-ui', 'sans-serif'],
    }

    },
  },
  plugins: [require('tailwind-scrollbar-hide')],
}
