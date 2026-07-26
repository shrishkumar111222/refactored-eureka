import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "media",
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        marigold: "#F59E1B",
        festive: "#D6336C",
        maroon: "#7B1E3A",
        haldi: "#FFC93C",
        leaf: "#2E7D52",
        cream: "#FFF8ED",
        ink: "#2A1A12",
        gold: "#C9A227",
      },
      fontFamily: {
        display: ["var(--font-display)"],
        body: ["var(--font-body)"],
      },
      boxShadow: {
        warm: "0 10px 30px -12px rgba(123, 30, 58, 0.35)",
        glow: "0 0 40px rgba(255, 201, 60, 0.45)",
      },
      keyframes: {
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        "fade-rise": {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        shimmer: "shimmer 2.5s ease-in-out 1",
        "fade-rise": "fade-rise 0.6s ease-out both",
      },
      borderRadius: {
        xl2: "1.25rem",
      },
    },
  },
  plugins: [],
};

export default config;
