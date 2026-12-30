import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './lib/**/*.{ts,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        base: {
          bg: '#101211',
          surface: '#191c1a',
          text: '#f5f5ef',
          muted: '#b3b8b4'
        },
        accent: {
          mint: '#87f5c8',
          blue: '#7aa2ff'
        }
      },
      fontFamily: {
        display: ['var(--font-display)', 'sans-serif'],
        body: ['var(--font-body)', 'sans-serif']
      },
      borderRadius: {
        xl: '1rem'
      }
    }
  },
  plugins: [require('tailwindcss-animate')]
};

export default config;
