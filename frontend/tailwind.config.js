/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        aura: {
          dark: '#000000',
          card: '#0d0d0d',
          border: '#262626',
          cyan: '#ef4444',
          blue: '#dc2626',
          purple: '#a3a3a3',
          amber: '#f59e0b',
          emerald: '#d4d4d4',
          rose: '#ef4444'
        },
        silver: {
          50: '#fafafa',
          100: '#f5f5f5',
          200: '#e5e5e5',
          300: '#d4d4d4',
          400: '#a3a3a3',
          500: '#737373',
          chrome: '#c0c0c0',
        },
        crimson: {
          light: '#f87171',
          DEFAULT: '#dc2626',
          dark: '#991b1b',
          glow: '#ef4444',
        }
      },
      animation: {
        'pulse-glow': 'pulseGlow 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'wave': 'wave 1.2s ease-in-out infinite',
        'spin-slow': 'spin 12s linear infinite',
      },
      keyframes: {
        pulseGlow: {
          '0%, 100%': { opacity: '1', filter: 'drop-shadow(0 0 15px rgba(220, 38, 38, 0.6))' },
          '50%': { opacity: '0.6', filter: 'drop-shadow(0 0 5px rgba(220, 38, 38, 0.2))' }
        },
        wave: {
          '0%, 100%': { transform: 'scaleY(0.4)' },
          '50%': { transform: 'scaleY(1.2)' }
        }
      }
    },
  },
  plugins: [],
}
