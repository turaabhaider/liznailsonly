/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        blush: "#F8DDE5",
        palepink: "#FCEEF2",
        nude: "#E8D4C7",
        rose: "#B75E78",
        warmwhite: "#FFFDFB",
        charcoal: "#292326",
      },
      fontFamily: {
        serif: ['"Playfair Display"', '"Cormorant Garamond"', "Georgia", "serif"],
        sans: ['"Inter"', '"Manrope"', "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};