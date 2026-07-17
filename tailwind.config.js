/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#eff9ff',
          100: '#def1ff',
          200: '#b6e5ff',
          300: '#75d1ff',
          400: '#2cbaff',
          500: '#00a1f5',
          600: '#0080d2',
          700: '#0066aa',
          800: '#05568c',
          900: '#0a4874',
          950: '#072d4d',
        },
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
      },
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
    require('@tailwindcss/forms'),
  ],
}