/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./components/**/*.{vue,js}",
    "./layouts/**/*.vue",
    "./pages/**/*.vue",
    "./plugins/**/*.{js,ts}",
    "./app.vue",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#4E342E",   // marrom escuro
        secondary: "#FFD700", // dourado
        accent: "#8B4513",    // marrom médio
        neutral: "#1C1C1C",   // preto quase puro
      },
    },
  },
  plugins: [],
}
