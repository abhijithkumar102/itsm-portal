/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        sn: {
          bg: '#f4f5f7',
          header: '#1b2a3a',
          sidebar: '#2e3d4e',
          card: '#ffffff',
          border: '#cbd5e1',
          accent: '#2563eb',
          success: '#16a34a',
          warning: '#ca8a04',
          danger: '#dc2626'
        }
      }
    },
  },
  plugins: [],
}
