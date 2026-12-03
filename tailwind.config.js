/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        bg: "var(--color-bg)",
        card: "var(--color-card)",
        "card-hover": "var(--color-card-hover)",
        primary: "var(--color-primary)",
        "primary-hover": "var(--color-primary-hover)",
        "on-primary": "var(--color-on-primary)",
        heading: "var(--color-heading)",
        body: "var(--color-body)",
        edge: "var(--color-border)",
      },
      fontFamily: {
        sans: ["var(--font-inter)"],
        display: ["var(--font-inter)"],
      },
      boxShadow: {
        "brutal-sm": "3px 3px 0px 0px #020A08",
        brutal: "5px 5px 0px 0px #020A08",
        "brutal-lg": "8px 8px 0px 0px #020A08",
      },
    },
  },
  plugins: [],
};
