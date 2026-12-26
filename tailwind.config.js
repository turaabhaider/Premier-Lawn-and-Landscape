/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        forest: "#173D2B",
        natural: "#6D984B",
        cream: "#F7F7F0",
        stone: "#D8D2C4",
        charcoal: "#242B27",
      },
      fontFamily: {
        serif: ['"Fraunces"', "Georgia", "serif"],
        sans: ['"Plus Jakarta Sans"', "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 14px 36px -14px rgba(23, 61, 43, 0.16)",
        card: "0 24px 56px -20px rgba(36, 43, 39, 0.22)",
      },
    },
  },
  plugins: [],
};