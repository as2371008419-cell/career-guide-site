/** @type {import('tailwindcss').Config} */
export default {
  future: {
    hoverOnlyWhenSupported: true,
  },
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        dsk: {
          bg: 'var(--color-bg)',
          txt: 'var(--color-txt)',
          gray: 'var(--color-gray)',
          light: 'var(--color-light)',
          kurame: 'var(--color-kurame)',
          hazy: 'var(--color-hazy)',
          hover: 'var(--color-btn-hover)',
          hoverInv: 'var(--color-btn-hover-inv)',
        },
      },
      fontFamily: {
        display: [
          '"Barlow"',
          '-apple-system',
          'BlinkMacSystemFont',
          '"PingFang SC"',
          'sans-serif',
        ],
        sans: [
          '"PingFang SC"',
          '"Hiragino Sans GB"',
          '"Microsoft YaHei"',
          '-apple-system',
          'BlinkMacSystemFont',
          'sans-serif',
        ],
      },
    },
  },
  plugins: [],
};
