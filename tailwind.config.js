/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f0f4ff',
          100: '#e0e8ff',
          500: '#6366f1',
          600: '#4f46e5',
          700: '#4338ca',
          900: '#0f172a',
        },
        riasec: {
          R: '#f43f5e', // Realista - Rose
          I: '#06b6d4', // Investigativo - Cyan
          A: '#a855f7', // Artístico - Purple
          S: '#10b981', // Social - Emerald
          E: '#f59e0b', // Emprendedor - Amber
          C: '#3b82f6', // Convencional - Blue
        }
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        }
      }
    },
  },
  plugins: [],
}
