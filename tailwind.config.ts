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
        espresso: "#211613",
        burgundy: "#641F32",
        gold: "#C5A46D",
        ivory: "#F5EFE5",
        sage: "#66735B",
        cream: "#FBF7F0",
        ink: "#3A2E27",
        muted: "#6E6055",
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        editorial: "-0.015em",
        wide: "0.18em",
      },
      boxShadow: {
        glass: "0 24px 70px -28px rgba(33, 22, 19, 0.45)",
        "glass-soft": "0 18px 48px -24px rgba(33, 22, 19, 0.32)",
        gold: "0 22px 60px -30px rgba(197, 164, 109, 0.8)",
        lift: "0 30px 80px -32px rgba(33, 22, 19, 0.55)",
      },
      backgroundImage: {
        "gold-line":
          "linear-gradient(90deg, rgba(197,164,109,0) 0%, rgba(197,164,109,0.9) 50%, rgba(197,164,109,0) 100%)",
        "ivory-fade":
          "linear-gradient(180deg, rgba(245,239,229,0) 0%, #F5EFE5 70%)",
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
        shimmer: {
          "0%": { backgroundPosition: "-160% 0" },
          "100%": { backgroundPosition: "260% 0" },
        },
        marquee: {
          "0%": { transform: "translate3d(0, 0, 0)" },
          "100%": { transform: "translate3d(-50%, 0, 0)" },
        },
        scrollcue: {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(200%)" },
        },
      },
      animation: {
        drift: "drift 26s ease-in-out infinite",
        "drift-slow": "drift-slow 32s ease-in-out infinite",
        shimmer: "shimmer 7s ease-in-out infinite",
        marquee: "marquee 70s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
