/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#15130f',
        paper: '#fbfaf6',
        sage: '#cfe7c6',
        blush: '#f3b9d3',
        coral: '#e75a3d',
        violet: '#7c5cf0',
        clay: '#e8543e',
        line: '#e4e0d6',
      },
      fontFamily: {
        display: ['"Fraunces"', 'serif'],
        body: ['"Inter"', 'sans-serif'],
      },
      maxWidth: {
        shell: '1240px',
      },
    },
  },
  plugins: [],
}
