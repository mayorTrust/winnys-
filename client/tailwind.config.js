/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        winnys: {
          red: 'rgb(var(--winnys-red-rgb) / <alpha-value>)',
          'red-dark': 'rgb(var(--winnys-red-dark-rgb) / <alpha-value>)',
          'red-soft': 'rgb(var(--winnys-red-soft-rgb) / <alpha-value>)',
          yellow: 'rgb(var(--winnys-yellow-rgb) / <alpha-value>)',
          'yellow-dark': 'rgb(var(--winnys-yellow-dark-rgb) / <alpha-value>)',
          'yellow-soft': 'rgb(var(--winnys-yellow-soft-rgb) / <alpha-value>)',
          white: 'rgb(var(--winnys-white-rgb) / <alpha-value>)',
          charcoal: 'rgb(var(--winnys-charcoal-rgb) / <alpha-value>)',
          ivory: 'rgb(var(--winnys-ivory-rgb) / <alpha-value>)',
          muted: 'rgb(var(--winnys-muted-rgb) / <alpha-value>)',
          border: 'rgb(var(--winnys-border-rgb) / <alpha-value>)',
        },
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
      },
      boxShadow: {
        subtle: '0 1px 3px rgba(36, 36, 36, 0.05), 0 1px 2px rgba(36, 36, 36, 0.03)',
        card: '0 8px 28px -8px rgba(36, 36, 36, 0.08)',
        elevated: '0 18px 48px -14px rgba(36, 36, 36, 0.14)',
      },
    },
  },
  plugins: [],
};
