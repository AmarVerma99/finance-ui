/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // You can add custom brand colors here if you want
        brand: {
          dark: '#0f172a',
          blue: '#3b82f6',
        }
      },
    },
  },
  plugins: [],
}