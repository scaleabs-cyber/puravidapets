/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#606C38',
        'deep-green': '#283618',
        cream: '#FEFAE0',
        accent: '#DDA15E',
        'cta-hover': '#BC6C25',
      },
      fontFamily: {
        'display': ['Cormorant', 'serif'],
        'sans': ['Inter', 'Manrope', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
