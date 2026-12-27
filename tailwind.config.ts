import type { Config } from "tailwindcss";

export default {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        walnut: "#4A2817", ivory: "#FBF1DF", wine: "#43111C", ink: "#2E1712", brassdark: "#8A5A14",
        teak: "#19110D",
        gold: "#F3C65F",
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
        glow: "0 8px 30px rgba(243,198,95,.25)",
      },
    },
  },
  plugins: [],
} satisfies Config;
