/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'tradesight-dark': '#0f1420',
        'tradesight-surface': '#111420',
        'tradesight-text': '#aab2bf',
        'tradesight-green': '#45c97f',
        'tradesight-red': '#ff6b6b',
        'tradesight-accent': '#3b82f6',
      },
    },
  },
  plugins: [],
}
