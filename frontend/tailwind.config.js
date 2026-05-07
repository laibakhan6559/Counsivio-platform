export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      boxShadow: {
        glow: '0 0 40px rgba(124, 58, 237, 0.2)'
      },
      backgroundImage: {
        hero: 'radial-gradient(circle at top, rgba(79, 70, 229, 0.18), transparent 35%), linear-gradient(135deg, #040404 0%, #0f172a 100%)'
      }
    }
  },
  plugins: []
};
