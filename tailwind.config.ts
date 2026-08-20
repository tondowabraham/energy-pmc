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
          charcoal: "#1A1A2E",
          brown: "#3D2314",
          cream: "#F7F8FA",
          gray: "#6B7280",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 4px 24px rgba(0, 0, 0, 0.06)",
        "card-hover": "0 8px 40px rgba(46, 173, 94, 0.12)",
      },
    },
  },
  plugins: [],
};

export default config;
