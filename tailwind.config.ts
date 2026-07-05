import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: "#5D2EFF",
          dark: "#3E1FB5",
          light: "#8C6BFF",
        },
      },
    },
  },
  plugins: [],
};

export default config;
