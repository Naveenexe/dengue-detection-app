/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: "rgba(var(--primary), <alpha-value>)", 
        secondary: "rgba(var(--secondary), <alpha-value>)", 
        accent: "rgba(var(--accent), <alpha-value>)", 
        background: "rgba(var(--background), <alpha-value>)", 
        surface: "rgba(var(--surface), <alpha-value>)",
        text: "rgba(var(--text), <alpha-value>)",
        muted: "rgba(var(--muted), <alpha-value>)",
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
