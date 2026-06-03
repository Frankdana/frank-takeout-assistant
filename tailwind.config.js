/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'PingFang SC', 'Microsoft YaHei', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 24px 80px rgba(56, 189, 248, 0.18)',
        soft: '0 16px 40px rgba(0, 0, 0, 0.22)',
      },
      animation: {
        float: 'float 5s ease-in-out infinite',
        scan: 'scan 1.6s ease-in-out infinite',
        cardflip: 'cardflip .32s ease-out',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        scan: {
          '0%': { transform: 'translateX(-80%)', opacity: '.15' },
          '50%': { opacity: '.8' },
          '100%': { transform: 'translateX(180%)', opacity: '.15' },
        },
        cardflip: {
          '0%': { transform: 'translateY(10px) scale(.98)', opacity: '.4' },
          '100%': { transform: 'translateY(0) scale(1)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
};
