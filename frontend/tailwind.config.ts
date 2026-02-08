/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: 'var(--primary-color, #3b82f6)',
        secondary: 'var(--secondary-color, #1f2937)',
        accent: 'var(--accent-color, #f59e0b)',
      },
      fontFamily: {
        sans: 'var(--font-family, system-ui, sans-serif)',
      },
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
  ],
}
