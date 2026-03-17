import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/app/**/*.{ts,tsx}',
    './src/components/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: '#243126',
        secondary: '#F5F7F3',
        accent: {
          green: '#748979',
          slate: '#64748B',
        },
        sage: {
          50: '#F5F7F3',
          100: '#E8EDE7',
          200: '#D3DDD1',
          300: '#BCC8BA',
          400: '#9FAF9D',
          500: '#7B907D',
          600: '#667A68',
          700: '#526553',
          800: '#3A493B',
          900: '#243126',
          950: '#161F18',
        },
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'monospace'],
      },
    },
  },
  plugins: [],
};

export default config;
