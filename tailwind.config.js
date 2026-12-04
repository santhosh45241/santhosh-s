/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        beige: "var(--color-bg)",
        sand: "var(--color-sand)",
        mocha: "var(--color-mocha)",
        "mocha-hover": "var(--color-mocha-hover)",
        charcoal: "var(--color-heading)",
        taupe: "var(--color-body)",
        surface: "var(--color-surface)",
        edge: "var(--color-border)",
      },
      fontFamily: {
        display: ["var(--font-display)"],
        sans: ["var(--font-sans)"],
      },
      boxShadow: {
        soft: "var(--shadow-soft)",
        "soft-hover": "var(--shadow-soft-hover)",
      },
    },
  },
  plugins: [],
};
