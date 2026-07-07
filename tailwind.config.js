/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Colors from the project introduction
        'nav-light': '#E5E7EB',
        'nav-dark': '#23155B',
        'main-light': '#CBD5E1',
        'main-dark': '#4322C9A3',
      },
    },
  },
  plugins: [],
}
