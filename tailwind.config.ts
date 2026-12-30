import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        bg: "#050507",
        surface: "#0B0B10",
        blue: {
          brand: "#477BFF",
          DEFAULT: "#477BFF",
        },
        violet: {
          brand: "#8B5CF6",
          DEFAULT: "#8B5CF6",
        },
      },
      fontFamily: {
        heading: ["var(--font-space-grotesk)", "sans-serif"],
        body: ["var(--font-inter)", "sans-serif"],
        serif: ["var(--font-serif)", "Georgia", "serif"],
      },
      boxShadow: {
        glow: "0 0 28px -6px rgba(139, 92, 246, 0.35)",
        "glow-violet": "0 0 32px -4px rgba(139, 92, 246, 0.45)",
      },
    },
  },
  plugins: [],
};

export default config;
