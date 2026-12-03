/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        primary: "var(--color-primary)",
        "primary-hover": "var(--color-primary-hover)",
        secondary: "var(--color-secondary)",
        accent: "var(--color-canvas)",
      },
      fontFamily: {
        sans: ["var(--font-inter)"],
        display: ["var(--font-inter)"],
      },
      boxShadow: {
        "brutal-sm": "3px 3px 0px 0px #171717",
        brutal: "5px 5px 0px 0px #171717",
        "brutal-lg": "8px 8px 0px 0px #171717",
      },
    },
  },
  plugins: [],
};
