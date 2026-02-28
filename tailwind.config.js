/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'slate-theme': '#D7D7D7',
        'electric-blue': '#F4B731',
        'neon-purple': '#1E1E1E',
      },
      boxShadow: {
        'neon-blue': '0 0 22px rgba(244, 183, 49, 0.45)',
        'neon-purple': '0 0 22px rgba(30, 30, 30, 0.35)',
      },
      animation: {
        gradient: 'gradientMove 9s ease infinite',
      },
      keyframes: {
        gradientMove: {
          '0%, 100%': { transform: 'translateX(-3%)' },
          '50%': { transform: 'translateX(3%)' },
        },
      },
    },
  },
  plugins: [],
};
