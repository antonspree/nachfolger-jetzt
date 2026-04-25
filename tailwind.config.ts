import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      maxWidth: {
        edition: "1280px",
        content: "720px",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        display: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      borderRadius: {
        sm: "0.375rem",
        DEFAULT: "0.5rem",
        md: "0.75rem",
        lg: "1rem",
        xl: "1.25rem",
        "2xl": "1rem",
        "3xl": "1.5rem",
      },
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        border: "var(--border)",
        muted: "var(--muted)",
        "muted-foreground": "var(--muted-foreground)",
        primary: "var(--primary)",
        "primary-foreground": "var(--primary-foreground)",
        ring: "var(--ring)",
        brand: {
          bg: "var(--color-bg)",
          subtle: "var(--color-bg-subtle)",
          muted: "var(--color-bg-muted)",
          border: "var(--color-border)",
          "border-strong": "var(--color-border-strong)",
          "text-muted": "var(--color-text-muted)",
          secondary: "var(--color-text-secondary)",
          text: "var(--color-text)",
        },
      },
      boxShadow: {
        hairline: "0 1px 0 var(--color-border)",
        market: "0 1px 2px 0 rgb(0 0 0 / 0.04), 0 2px 8px 0 rgb(0 0 0 / 0.04)",
        "market-lg": "0 4px 24px -4px rgb(0 0 0 / 0.08), 0 1px 2px rgb(0 0 0 / 0.04)",
      },
      keyframes: {
        "nav-progress": {
          from: { width: "0%" },
          to: { width: "100%" },
        },
      },
      animation: {
        "nav-progress": "nav-progress 0.35s ease-out forwards",
      },
    },
  },
  plugins: [],
};
export default config;
