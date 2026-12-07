/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: '#1a1714',
          soft: '#4a423a',
          muted: '#8a7f72',
        },
        cream: {
          DEFAULT: '#faf7f2',
          dark: '#f3eee5',
        },
        gold: {
          50: '#fbf7eb',
          100: '#f5ecd2',
          200: '#ead9a5',
          300: '#dfc278',
          400: '#d4ab55',
          500: '#c9963c',
          600: '#b07c2e',
          700: '#8d5f26',
          800: '#6b471f',
          900: '#4d3317',
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Jost"', 'system-ui', 'sans-serif'],
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideIn: {
          '0%': { transform: 'translateX(100%)' },
          '100%': { transform: 'translateX(0)' },
        },
        slideOut: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(100%)' },
        },
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-out both',
        'slide-in': 'slideIn 0.3s cubic-bezier(0.32, 0.72, 0, 1) both',
        'slide-out': 'slideOut 0.3s cubic-bezier(0.32, 0.72, 0, 1) both',
      },
    },
  },
  plugins: [],
};
