import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          red: "var(--color-accent)",
          "red-hover": "var(--color-accent-hover)",
          cream: "var(--color-bg)",
          tinted: "var(--color-bg-tinted)",
          surface: "var(--color-surface)",
          ink: "var(--color-text)",
          muted: "var(--color-muted)",
          border: "var(--color-border)",
          footer: "var(--color-footer)",
        },
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      maxWidth: {
        container: "1120px",
      },
      borderRadius: {
        card: "16px",
      },
      keyframes: {
        "spin-slow": {
          from: { transform: "rotate(0deg)" },
          to: { transform: "rotate(360deg)" },
        },
        "spin-reverse-slow": {
          from: { transform: "rotate(360deg)" },
          to: { transform: "rotate(0deg)" },
        },
        "fade-up": {
          from: { opacity: "0", transform: "translateY(18px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "spin-slow": "spin-slow 48s linear infinite",
        "spin-reverse-slow": "spin-reverse-slow 64s linear infinite",
        "fade-up": "fade-up 0.65s ease-out forwards",
      },
    },
  },
  plugins: [],
};

export default config;
