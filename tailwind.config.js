/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        royal: {
          50: '#eef0ff',
          100: '#dde1ff',
          200: '#c2c8ff',
          300: '#979fff',
          400: '#6b6dff',
          500: '#4a4cff',
          600: '#323395',
          700: '#2a2a78',
          800: '#1e1e5a',
          900: '#181c44',
          950: '#0f1028',
        },
        gold: {
          400: '#d4af37',
          500: '#c9a227',
          600: '#a68520',
        },
      },
    },
  },
  plugins: [],
}
