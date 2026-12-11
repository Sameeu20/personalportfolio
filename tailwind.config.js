/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/app/themes/classic/**/*.{html,ts}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#6366F1',
        hover: '#4F46E5',
        background: '#FFFFFF',
        'secondary-background': '#F8FAFC',
        heading: '#111827',
        body: '#4B5563',
        border: '#E5E7EB',
      },
      fontFamily: {
        sans: ['Manrope', 'Inter', 'sans-serif'],
      },
      keyframes: {
        'fade-in': {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in-up': {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'slide-in-left': {
          '0%': { opacity: '0', transform: 'translateX(-20px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        }
      },
      animation: {
        'fade-in': 'fade-in 0.8s ease-out forwards',
        'fade-in-up': 'fade-in-up 0.8s ease-out forwards',
        'slide-in-left': 'slide-in-left 0.8s ease-out forwards',
      }
    },
  },
  plugins: [],
}
