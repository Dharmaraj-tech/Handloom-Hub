import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        handloom: {
          50: "#fdf8f4",
          100: "#f9ede2",
          200: "#f3dac3",
          300: "#ebbf99",
          400: "#e09c6a",
          500: "#d97d44",
          600: "#cb6233",
          700: "#a94a28",
          800: "#883d26",
          900: "#6e3522",
          950: "#3c190f",
        },
        terracotta: {
          500: "#c85a32",
          600: "#b34722",
        },
        indigoCraft: {
          600: "#1e3a5f",
          800: "#0f233d",
        },
        goldenZari: {
          400: "#f5c542",
          500: "#d49f19",
          600: "#b5810d",
        }
      },
      fontFamily: {
        serif: ["var(--font-playfair)", "serif"],
        sans: ["var(--font-inter)", "sans-serif"],
      }
    },
  },
  plugins: [],
};
export default config;
