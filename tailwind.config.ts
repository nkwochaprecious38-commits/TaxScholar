import type { Config } from 'tailwindcss';
export default {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: { sans: ['"Manrope Variable"', 'Manrope', 'system-ui', 'sans-serif'] },
      colors: {
        brand: { DEFAULT: '#FF0F50', dark: '#B50B39' },
        ink: '#0f0f0f',
        azure: { DEFAULT: '#006AC9', light: '#7FC3FE', sky: '#9DDDFF' },
      },
      maxWidth: { page: '1280px' },
    },
  },
  plugins: [],
} satisfies Config;
