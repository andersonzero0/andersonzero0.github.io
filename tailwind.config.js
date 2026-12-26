/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ["class"],
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        paper: "var(--paper)",
        surface: "var(--surface)",
        "surface-subtle": "var(--surface-subtle)",
        "hero-bg": "var(--hero-bg)",
        "hero-fg": "var(--hero-fg)",
        "hero-muted": "var(--hero-muted)",
        "hero-hairline": "var(--hero-hairline)",
        "footer-bg": "var(--footer-bg)",
        "footer-fg": "var(--footer-fg)",
        "footer-muted": "var(--footer-muted)",
        ink: "var(--ink)",
        "ink-muted": "var(--ink-muted)",
        "ink-soft": "var(--ink-soft)",
        hairline: "var(--hairline)",
        "hairline-strong": "var(--hairline-strong)",
        ochre: "var(--ochre)",
        "ochre-bright": "var(--ochre-bright)",
        "ochre-soft": "var(--ochre-soft)",
        crimson: "var(--crimson)",
        "crimson-soft": "var(--crimson-soft)",
      },
      fontFamily: {
        display: ["var(--font-display)"],
        body: ["var(--font-body)"],
        mono: ["var(--font-mono)"],
      },
      borderRadius: {
        sm: "4px",
        DEFAULT: "6px",
        md: "6px",
        lg: "10px",
        xl: "12px",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};
