/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        night: "var(--color-night)",
        ink: "var(--color-ink)",
        mist: "var(--color-mist)",
        faint: "var(--color-faint)",
        azure: "var(--color-azure)",
        sky: "var(--color-sky)",
      },
      fontFamily: {
        sans: ["var(--font-sans)"],
        serif: ["var(--font-serif)"],
        mono: ["var(--font-mono)"],
      },
    },
  },
  plugins: [],
};
