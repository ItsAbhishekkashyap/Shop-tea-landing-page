import type { Config } from "tailwindcss";

export default {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        walnut: "#4A2817",
        ivory: "#FBF1DF",
        wine: "#43111C",
        winedeep: "#290810",
        ink: "#2E1712",
        brassdark: "#8A5A14",
        teak: "#19110D",
        gold: "#F3C65F",
        goldsoft: "#FFF2C8",
        brass: "#D49B35",
        maroon: "#6B1F2A",
        steel: "#D1D5DB",
        cream: "#F6ECDC",
      },
      fontFamily: {
        display: ["var(--font-display)", "var(--font-hindi)", "serif"],
        body: ["var(--font-body)", "var(--font-hindi)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      boxShadow: {
        led: "0 0 0 1px rgba(243,198,95,.55), 0 0 24px rgba(243,198,95,.28), 0 0 80px rgba(212,155,53,.18)",
        glow: "0 10px 34px rgba(243,198,95,.3)",
        royal: "0 24px 60px -20px rgba(18,3,7,.75), 0 0 0 1px rgba(243,198,95,.28)",
      },
    },
  },
  plugins: [],
} satisfies Config;
