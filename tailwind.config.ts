import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        olive: "#141914",
        moss: "#1E251E",
        terracotta: "#D88C5A",
        sage: "#C8D1BE",
        ivory: "#FAF6F0",
        taupe: "#B8C0B0",
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Georgia", "serif"],
        script: ["var(--font-script)", "cursive"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        editorial: "-0.02em",
      },
      boxShadow: {
        glass: "0 8px 32px rgba(20, 25, 20, 0.55)",
        "glass-glow": "0 12px 35px rgba(216, 140, 90, 0.16)",
      },
      backgroundImage: {
        "mesh-amber":
          "radial-gradient(circle at center, rgba(216,140,90,0.16), transparent 70%)",
        "mesh-moss":
          "radial-gradient(circle at center, rgba(42,53,41,0.9), transparent 70%)",
      },
      keyframes: {
        drift: {
          "0%, 100%": { transform: "translate3d(0, 0, 0) scale(1)" },
          "50%": { transform: "translate3d(2.5rem, -2rem, 0) scale(1.08)" },
        },
        "drift-slow": {
          "0%, 100%": { transform: "translate3d(0, 0, 0) scale(1.05)" },
          "50%": { transform: "translate3d(-2rem, 2.5rem, 0) scale(0.96)" },
        },
      },
      animation: {
        drift: "drift 26s ease-in-out infinite",
        "drift-slow": "drift-slow 32s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
