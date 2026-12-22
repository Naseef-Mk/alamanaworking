import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#f7f7f2",
        ink: "#172a22",
        forest: "#153c2e",
        brand: "#256847",
        leaf: "#c1ee79",
        mist: "#eef2e9",
        surface: "#fffefa",
        line: "rgba(31, 57, 43, 0.14)",
        "line-strong": "rgba(31, 57, 43, 0.17)",
        muted: "#64746a",
        footer: "#102c22",
        sky: "#0aa2df",
      },
      fontFamily: {
        sans: ["var(--font-dm-sans)", "Arial", "sans-serif"],
        display: ["var(--font-manrope)", "Arial", "sans-serif"],
      },
      boxShadow: {
        card: "0 18px 54px rgba(20, 45, 37, 0.08)",
      },
    },
  },
  plugins: [],
};

export default config;
