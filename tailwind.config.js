/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        canvas: '#FAF9F6',
        primary: {
          DEFAULT: '#0F766E',
          hover: '#0d655e',
        },
        surface: '#E8F3F0',
        line: '#D9E5E2',
        ink: {
          DEFAULT: '#1E293B',
          soft: '#3C475A',
        },
        accent: {
          DEFAULT: '#F59E0B',
          surface: '#FFEEDE',
          text: '#472A00',
        },
        success: {
          DEFAULT: '#15803D',
          surface: '#C5FFCA',
          text: '#00210A',
        },
        danger: '#801D28',
      },
      fontFamily: {
        heading: ['Mulish', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        body: ['"Radio Canada Big"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(30, 41, 59, 0.04), 0 12px 32px rgba(30, 41, 59, 0.06)',
        pop: '0 24px 64px rgba(30, 41, 59, 0.18)',
      },
    },
  },
  plugins: [],
}
