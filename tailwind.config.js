/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        obsidian: "#0B0B0B",
        ivory: "#F5F2EA",
        gold: "#C9A96E",
        charcoal: "#161412",
      },
      fontFamily: {
        display: ["Cormorant Garamond", "serif"],
        sans: ["Inter", "sans-serif"],
      },
      letterSpacing: { widest2: ".28em" },
      animation: {
        marquee: "marquee 24s linear infinite",
        infinity: "spin 18s linear infinite",
      },
      keyframes: { marquee: { to: { transform: "translateX(-50%)" } } },
    },
  },
  plugins: [],
};
