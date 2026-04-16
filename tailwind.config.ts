import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        obsidian: "#0B0B0B",
        ivory: "#FFFFFF",
        champagne: "#C9A96E",
        graphite: "#171717",
        smoke: "#A7A7A7"
      },
      fontFamily: {
        sans: ["Inter", "Avenir Next", "Helvetica Neue", "Arial", "sans-serif"],
        serif: ["Cormorant Garamond", "Playfair Display", "Georgia", "serif"]
      },
      boxShadow: {
        gold: "0 20px 60px rgba(201, 169, 110, 0.16)"
      }
    }
  },
  plugins: []
};

export default config;
