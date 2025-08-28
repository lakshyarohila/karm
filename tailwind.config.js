/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        parchment: '#F8F1E4',
        granthRed: '#B22222',
        granthBrown: '#3B2F2F',
        granthGold: '#C2A14D',
      },
      backgroundImage: {
        'parchment': "url('/images/parchment.jpg')",
      },
    },
  },
  plugins: [],
}
