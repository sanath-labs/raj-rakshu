/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        champagne: "#F7E7CE",
        ivory: "#FFFFF0",
        cream: { DEFAULT: "#FBF5EA", light: "#FFFDD0", dark: "#F5F0E1" },
        maroon: { DEFAULT: "#800020", dark: "#4A1C28", deep: "#5C0A2D", light: "#6B2D3E" },
        blush: { DEFAULT: "#DE6FA1", soft: "#F4C2C2", light: "#FFE4E9" },
        rose: "#B83A63",
        gold: { DEFAULT: "#D4AF37", soft: "rgba(168,122,46,.35)", light: "#F0D78C", dark: "#A87A2E", muted: "#C9A84C" },
        beige: { DEFAULT: "#F5F0E1", warm: "#E8DCC8" },
      },
      boxShadow: {
        card: "0 30px 60px -20px rgba(74, 28, 40, 0.45)",
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', "Georgia", "serif"],
        sans: ['"Jost"', "system-ui", "sans-serif"],
        script: ['"Great Vibes"', "cursive"],
      },
      animation: {
        "float": "float 6s ease-in-out infinite",
        "float-slow": "float 8s ease-in-out infinite",
        "shimmer": "shimmer 3s ease-in-out infinite",
        "pulse-soft": "pulse-soft 2.4s ease-out infinite",
        "music-bar": "music-bar 0.8s ease-in-out infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-12px)" },
        },
        shimmer: {
          "0%, 100%": { opacity: "0.4" },
          "50%": { opacity: "1" },
        },
        "pulse-soft": {
          "0%": { transform: "scale(1)", opacity: "0.85" },
          "100%": { transform: "scale(1.45, 1.9)", opacity: "0" },
        },
        "music-bar": {
          "0%, 100%": { height: "4px" },
          "50%": { height: "16px" },
        },
      },
    },
  },
  plugins: [],
};
