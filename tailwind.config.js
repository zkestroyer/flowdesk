/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      colors: {
        background: {
          light: '#F5F5F7', // Apple-esque off-white background
          dark: '#000000',  // Pure black
        },
        bento: {
          light: '#FFFFFF', // Pure white cards
          dark: '#0F0F11',  // Slightly elevated off-black for cards
        },
        primary: '#FF4F00', // Electric Coral accent
        primaryHover: '#E64600',
        neutral: {
          900: '#111111',
          800: '#222222',
          700: '#333333',
          400: '#888888',
          100: '#F4F4F5',
        }
      },
      borderRadius: {
        'bento': '2rem', // Massive border radius for Bento cells
        'bento-sm': '1.25rem',
      },
      boxShadow: {
        'bento': '0 8px 30px rgba(0, 0, 0, 0.04)',
        'bento-dark': '0 8px 30px rgba(0, 0, 0, 0.2)',
      }
    },
  },
  plugins: [],
}
