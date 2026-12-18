const channels = (name: string) => `rgb(var(--${name}) / <alpha-value>)`;

/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class", // Enable class-based dark mode
  content: [
    "./components/**/*.{js,ts,jsx,tsx}",
    "./app/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      screens: {
        // Large enough for the car dashboard. Keep in step with app/globals.css.
        hud: { raw: "(min-width: 1280px) and (min-height: 640px)" },
      },
      colors: {
        surface: channels("surface"),
        panel: channels("panel"),
        ink: channels("ink"),
        muted: channels("muted"),
        accent: channels("accent"),
        indicator: channels("indicator"),
        line: "var(--line)",
        rule: "var(--rule)",
        edge: "var(--edge)",
      },
      fontFamily: {
        sans: ["var(--font-figtree)", "sans-serif"],
        display: ["var(--font-archivo)", "sans-serif"],
        mono: ["var(--font-jetbrains-mono)", "monospace"],
      },
    },
  },
  plugins: [],
};
