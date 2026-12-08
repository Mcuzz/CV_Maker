/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0a0a0a",
        paper: "#ffffff",
        mist: "#f4f4f5",
        line: "#e4e4e7",
        accent: {
          DEFAULT: "#6c5ce7",
          soft: "#efeaff",
        },
      },
      fontFamily: {
        display: ["'Fraunces'", "serif"],
        sans: ["'Inter'", "system-ui", "sans-serif"],
      },
      fontFamily: {
        mono: ["IBM Plex Mono", "monospace"],
        editorial: ["Archivo Black", "sans-serif"],
        condensed: ["Barlow Condensed", "sans-serif"],
      },
    },
  },
  plugins: [],

};
