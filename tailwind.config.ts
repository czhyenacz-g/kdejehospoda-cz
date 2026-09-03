import type { Config } from "tailwindcss";

export default {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Jednoduchá "hospodská" paleta — jantarová/pivní pro CTA a
        // akcenty, žádný komplikovaný design systém (viz zadání).
        beer: {
          50: "#FFF8EB",
          100: "#FEECC7",
          400: "#E8A93A",
          600: "#C97F1E",
          700: "#A8651A",
          900: "#4A2E0F",
        },
      },
    },
  },
  plugins: [],
} satisfies Config;
