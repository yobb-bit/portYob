import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "rgb(var(--bg) / <alpha-value>)",
        ink: "rgb(var(--ink) / <alpha-value>)",
        accent: "rgb(var(--accent) / <alpha-value>)",
        "gray-50": "rgb(var(--g50) / <alpha-value>)",
        "gray-100": "rgb(var(--g100) / <alpha-value>)",
        "gray-200": "rgb(var(--g200) / <alpha-value>)",
        "gray-300": "rgb(var(--g300) / <alpha-value>)",
        "gray-400": "rgb(var(--g400) / <alpha-value>)",
        "gray-500": "rgb(var(--g500) / <alpha-value>)",
        "gray-600": "rgb(var(--g600) / <alpha-value>)",
        "gray-700": "rgb(var(--g700) / <alpha-value>)",
        "gray-800": "rgb(var(--g800) / <alpha-value>)",
        "gray-900": "rgb(var(--g900) / <alpha-value>)",
        "gray-950": "rgb(var(--g950) / <alpha-value>)",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        body: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
        serif: ["var(--font-serif)", "Georgia", "serif"],
        pixel: ["var(--font-pixel)", "var(--font-mono)", "monospace"],
        display: ["var(--font-pixel)", "var(--font-mono)", "monospace"],
      },
      boxShadow: {
        card: "0 8px 22px -14px rgba(10, 10, 10, 0.25)",
        "card-hover": "0 18px 36px -20px rgba(10, 10, 10, 0.36)",
        deck: "0 26px 55px -22px rgba(10, 10, 10, 0.30)",
        modal: "0 40px 90px -20px rgba(10, 10, 10, 0.35)",
      },
      transitionTimingFunction: {
        "ease-out-expo": "cubic-bezier(0.16, 1, 0.3, 1)",
        "ease-deck": "cubic-bezier(0.22, 1, 0.36, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
