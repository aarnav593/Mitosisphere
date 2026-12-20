/** @type {import('tailwindcss').Config} */
const defaultTheme = require("tailwindcss/defaultTheme");
module.exports = {
  content: ["./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#F5F1FE",
          100: "#EBE3FD",
          200: "#D9CBFB",
          300: "#BCA3F6",
          400: "#9B76EE",
          500: "#7C4FE3",
          600: "#6837D1",
          700: "#562AB0",
          800: "#46248E",
          900: "#2E1A5E",
        },
        aqua: {
          50: "#E8F8FB",
          100: "#C9EEF6",
          400: "#3CC3DF",
          500: "#17AACB",
          600: "#0E8AA8",
          700: "#0B6F87",
        },
        ink: {
          DEFAULT: "#16122A",
          soft: "#464654",
          muted: "#6B6B78",
        },
        paper: "#F5F5F7",
        line: "#E4E4E9",
      },
      fontFamily: {
        sans: ["Inter Variable", "Inter", ...defaultTheme.fontFamily.sans],
        display: ["Fraunces Variable", "Georgia", ...defaultTheme.fontFamily.serif],
      },
      boxShadow: {
        soft: "0 1px 2px rgba(22,18,42,0.04), 0 8px 24px -12px rgba(22,18,42,0.10)",
        lift: "0 2px 4px rgba(22,18,42,0.04), 0 24px 48px -20px rgba(86,42,176,0.28)",
      },
    },
  },
  plugins: [require("@tailwindcss/typography")],
};
