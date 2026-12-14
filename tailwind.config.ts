import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["Cormorant Garamond", "Georgia", "serif"],
        sans: ["Manrope", "Inter", "system-ui", "sans-serif"],
      },
      colors: {
        ink: "rgb(var(--background-rgb) / <alpha-value>)",
        charcoal: "var(--surface)",
        graphite: "var(--surface-light)",
        accent: "rgb(var(--accent-rgb) / <alpha-value>)",
        "accent-light": "#b1e4ff",
        bone: "rgb(var(--text-rgb) / <alpha-value>)",
        mist: "var(--text-muted)",
      },
      boxShadow: {
        premium: "0 28px 80px rgba(0,0,0,0.35)",
        accent: "0 0 36px rgb(var(--accent-rgb) / 0.18)",
      },
    },
  },
  plugins: [],
} satisfies Config;
