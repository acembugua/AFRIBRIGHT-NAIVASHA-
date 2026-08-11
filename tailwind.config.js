/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#050E1E",
        navy: {
          950: "#081327",
          900: "#0B1C38",
          800: "#0F2648",
          700: "#15335E",
        },
        azure: {
          500: "#1C5FC4",
          400: "#2E7BE0",
          300: "#5FA0F0",
        },
        lime: {
          500: "#7CC22E",
          400: "#9AD84A",
          300: "#BBE873",
        },
        mist: "#EAF2FB",
      },
      fontFamily: {
        display: ["'Space Grotesk'", "sans-serif"],
        body: ["'Inter'", "sans-serif"],
        mono: ["'IBM Plex Mono'", "monospace"],
      },
      boxShadow: {
        glow: "0 0 60px -12px rgba(124, 194, 46, 0.35)",
        deep: "0 30px 80px -20px rgba(5, 14, 30, 0.6)",
      },
    },
  },
  plugins: [],
}

