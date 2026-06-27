import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/data/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        ivory: "#fbf4ec",
        milk: "#fffaf4",
        blush: "#e8b8b7",
        rosewood: "#9e5c62",
        champagne: "#c9a86a",
        sage: "#8f9b82",
        ink: "#332525"
      },
      boxShadow: {
        premium: "0 24px 80px rgba(114, 77, 76, 0.18)",
        glow: "0 0 80px rgba(232, 184, 183, 0.35)"
      },
      fontFamily: {
        serif: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-body)", "Inter", "Arial", "sans-serif"]
      }
    }
  },
  plugins: []
};

export default config;
