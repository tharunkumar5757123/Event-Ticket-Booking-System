export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#101828',
        coral: '#ff5c45',
        cream: '#f7f7f5',
        violet: '#6d5dfc'
      },
      fontFamily: {
        sans: ['Manrope', 'Arial', 'sans-serif']
      },
      boxShadow: {
        soft: '0 20px 60px rgba(16, 24, 40, 0.08)',
        glow: '0 16px 40px rgba(255, 92, 69, 0.28)'
      }
    }
  },
  plugins: []
};

