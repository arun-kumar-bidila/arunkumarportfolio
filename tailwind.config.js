// tailwind.config.js - Use EXTEND
/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    fontFamily: {
      poppins: ["Poppins", "sans-serif"],
    },
    extend: {
      backgroundImage: {
        'hero-bg': "url('/src/assets/hero-bg.jpg')",
      },
    },
  },
  plugins: [],
};
