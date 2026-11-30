/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./assets/js/**/*.js"],
  theme: {
    extend: {
      colors: {
        cafe: "#3B2A21",
        madeira: "#806044",
        areia: "#EAE2D6",
        papel: "#F8F6F2",
        grafite: "#242321"
      },
      fontFamily: {
        display: ["Cormorant Garamond", "Georgia", "serif"],
        sans: ["Manrope", "Arial", "sans-serif"]
      }
    }
  },
  plugins: []
};
