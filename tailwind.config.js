/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        obsidian: {
          DEFAULT: '#0D0D12',
          card: '#12121A',
          border: '#1E1E2A',
          dark: '#07070A',
        },
        champagne: {
          DEFAULT: '#C9A84C',
          hover: '#DBBE68',
          light: '#E5D5A6',
          dim: 'rgba(201, 168, 76, 0.15)',
        },
        ivory: {
          DEFAULT: '#FAF8F5',
          muted: '#E6E3DC',
        },
        slate: {
          DEFAULT: '#2A2A35',
          muted: '#6B6B7E',
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        serif: ['"Playfair Display"', 'serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      borderRadius: {
        '3xl': '2rem',
        '4xl': '3rem',
      }
    },
  },
  plugins: [],
}
