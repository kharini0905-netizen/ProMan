/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f5f3ff',
          100: '#ede9fe',
          200: '#ddd6fe',
          300: '#c4b5fd',
          400: '#a78bfa',
          500: '#8b5cf6',
          600: '#7c3aed',
          700: '#6d28d9',
          800: '#5b21b6',
          900: '#4c1d95',
        },
        slack: {
          sidebar: '#3F0E40',
          hover: '#350d36',
          active: '#1164A3',
          border: '#522653',
        },
        clickup: {
          purple: '#7B68EE',
          pink: '#FF00DF',
          blue: '#1E90FF',
          green: '#2ECC71',
          urgent: '#E74C3C',
          high: '#E67E22',
          normal: '#3498DB',
          low: '#95A5A6',
        }
      }
    },
  },
  plugins: [],
}
