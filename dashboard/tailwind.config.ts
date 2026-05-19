import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        terminal: {
          bg: "#0a0c10",
          panel: "#12161e",
          border: "#1f2937",
          accent: "#3b82f6",
          danger: "#ef4444",
        },
      },
      boxShadow: {
        panel: "0 0 0 1px rgb(31 41 55 / 0.6), 0 18px 48px rgb(0 0 0 / 0.35)",
      },
    },
  },
  plugins: [],
};

export default config;
