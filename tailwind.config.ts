import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          green: "#2EAD5E",
          "green-dark": "#006837",
          "green-deep": "#004D25",
          "green-light": "#E8F5EE",
          "green-accent": "#00E599",
          cyan: "#00C2D1",
          teal: "#00B4D8",
          charcoal: "#1A1A2E",
          midnight: "#120D26",
          dark: "#0E091E",
          navy: "#181335",
          cardDark: "#1E1642",
          cardBorder: "#2D225C",
          brown: "#3D2314",
          cream: "#F7F8FA",
          gray: "#6B7280",
          gold: "#F59E0B",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 4px 24px rgba(0, 0, 0, 0.06)",
        "card-hover": "0 8px 40px rgba(46, 173, 94, 0.12)",
        glow: "0 0 40px rgba(46, 173, 94, 0.25)",
        "glow-cyan": "0 0 35px rgba(0, 194, 209, 0.3)",
        "glow-purple": "0 0 40px rgba(110, 50, 240, 0.2)",
      },
    },
  },
  plugins: [],
};

export default config;
