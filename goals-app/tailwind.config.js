/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#28A745",
        "background-light": "#F8F9FA",
        "background-dark": "#0A1016",
        "text-light-primary": "#003366",
        "text-light-secondary": "#6C757D",
        "text-dark-primary": "#F8F9FA",
        "text-dark-secondary": "#9EADBB",
        "card-light": "#FFFFFF",
        "card-dark": "#16202B",
        "border-light": "#E0E0E0",
        "border-dark": "#313f50",
      },
      fontFamily: {
        display: ["Manrope", "sans-serif"],
      },
      borderRadius: {
        DEFAULT: "0.5rem",
        lg: "1rem",
        xl: "1.5rem",
        full: "9999px",
      },
    },
  },
  plugins: [require("@tailwindcss/forms")],
};
