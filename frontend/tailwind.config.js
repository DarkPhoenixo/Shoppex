/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#fff7ed',
          100: '#ffedd5',
          200: '#fed7aa',
          300: '#fdba74',
          400: '#fb923c',
          500: '#f97316',
          600: '#ea580c',
          700: '#c2410c',
          800: '#9a3412',
          900: '#7c2d12',
        },
        surface: {
          50: '#f8fafc',
          100: '#f1f5f9',
          900: '#0f172a',
        },
      },
      fontFamily: {
        display: ['"Segoe UI"', 'system-ui', 'sans-serif'],
        body: ['"Segoe UI"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 4px 24px -4px rgba(15, 23, 42, 0.08)',
        glow: '0 8px 32px -8px rgba(249, 115, 22, 0.35)',
      },
      backgroundImage: {
        'hero-gradient':
          'linear-gradient(135deg, #fff7ed 0%, #ffedd5 35%, #fef3c7 70%, #fce7f3 100%)',
        'card-gradient': 'linear-gradient(145deg, #ffffff 0%, #fff7ed 100%)',
      },
    },
  },
  plugins: [],
};
