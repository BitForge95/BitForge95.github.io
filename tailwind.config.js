/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        serif: [
          '"Source Serif 4"',
          "Georgia",
          "Cambria",
          '"Times New Roman"',
          "serif",
        ],
        sans: [
          '"Source Sans 3"',
          "system-ui",
          "-apple-system",
          "BlinkMacSystemFont",
          '"Segoe UI"',
          "sans-serif",
        ],
        mono: [
          '"IBM Plex Mono"',
          "ui-monospace",
          "SFMono-Regular",
          "Menlo",
          "Monaco",
          "Consolas",
          "monospace",
        ],
      },
      colors: {
        ground: "var(--bg-ground)",
        artifact: "var(--bg-artifact)",
        ink: "var(--ink-primary)",
        muted: "var(--ink-secondary)",
        rule: "var(--rule)",
        accent: "var(--accent)",
      },
    },
  },
  plugins: [],
};
