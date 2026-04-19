/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        "row-even": {
          DEFAULT: "#ffffff",
          dark: "#1e293b",
        },
        "row-odd": {
          DEFAULT: "#f3f4f6",
          dark: "#263044",
        },
        "row-hover": {
          DEFAULT: "#e5e7eb",
          dark: "#2d3a50",
        },
      },
    },
  },
  plugins: [],
}