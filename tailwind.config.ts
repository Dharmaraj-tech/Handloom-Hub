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
        burgundy: {
          DEFAULT: "#722F37",
          50: "#faf4f5",
          100: "#f5e8e9",
          200: "#edd4d6",
          300: "#dfb5b8",
          400: "#cb8d92",
          500: "#b3646b",
          600: "#98474f",
          700: "#722F37",
          800: "#5e262c",
          900: "#512429",
          950: "#2d1013",
        },
        ivory: {
          DEFAULT: "#F7F2E8",
          light: "#FAF7F1",
          dark: "#ECE4D5",
        },
        gold: {
          DEFAULT: "#C5A46D",
          light: "#D8C198",
          dark: "#A7864E",
        },
        forest: {
          DEFAULT: "#254C3A",
          light: "#33674f",
          dark: "#1a3528",
        },
        sand: "#E8DDCC",
        charcoal: "#332B27",
        terracotta: "#A65A42",
        heritageBorder: "#E5D9C9",
        mutedText: "#665A50",
      },
      fontFamily: {
        serif: ["'Playfair Display'", "Georgia", "serif"],
        cormorant: ["'Cormorant Garamond'", "Georgia", "serif"],
        sans: ["'Inter'", "-apple-system", "BlinkMacSystemFont", "sans-serif"],
      },
      borderRadius: {
        classic: "8px",
      }
    },
  },
  plugins: [],
};
export default config;
