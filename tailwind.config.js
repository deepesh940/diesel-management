/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          blue: '#1A56DB', // approximate blue from screenshots
          dark: '#111827',
          gray: '#F3F4F6',
          sidebar: '#FFFFFF',
        }
      }
    },
  },
  plugins: [],
}
