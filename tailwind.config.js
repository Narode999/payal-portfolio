/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx}", "./components/**/*.{js,jsx}"],
  theme: { extend: { colors: { ink: "#111111", paper: "#f5f2ec", mist: "#b8b4ad", lime: "#c8ff2e" }, fontFamily: { sans: ["var(--font-sans)"], mono: ["var(--font-mono)"] } } },
  plugins: []
};
