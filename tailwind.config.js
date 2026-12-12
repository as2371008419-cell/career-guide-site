/** @type {import('tailwindcss').Config} */
export default {
  future: {
    hoverOnlyWhenSupported: true,
  },
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        apple: {
          bg: '#F5F5F7',
          card: '#FFFFFF',
          dark: '#1D1D1F',
          text: '#1D1D1F',
          secondary: '#6E6E73',
          muted: '#86868B',
          blue: '#0071E3',
          blueHover: '#0077ED',
        },
      },
      fontFamily: {
        sans: [
          '-apple-system',
          'BlinkMacSystemFont',
          '"SF Pro Display"',
          '"SF Pro Text"',
          '"PingFang SC"',
          '"Hiragino Sans GB"',
          '"Microsoft YaHei"',
          'sans-serif',
        ],
      },
      boxShadow: {
        'apple-card': '0 4px 24px rgba(0, 0, 0, 0.04)',
        'apple-card-hover': '0 12px 32px rgba(0, 0, 0, 0.08)',
      },
    },
  },
  plugins: [],
};
