/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#fff1f0',
          100: '#ffe0db',
          200: '#ffc5bc',
          300: '#ff9e8f',
          400: '#ff6b56',
          500: '#ff3e25',
          600: '#ed2007',
          700: '#c71604',
          800: '#a4170a',
          900: '#88190f',
        },
        emergency: {
          red: '#dc2626',
          orange: '#ea580c',
          yellow: '#d97706',
          green: '#16a34a',
        },
        dark: {
          900: '#0a0a0f',
          800: '#0f0f1a',
          700: '#161625',
          600: '#1e1e30',
          500: '#252540',
        },
        accent: {
          blue: '#3b82f6',
          cyan: '#06b6d4',
          purple: '#8b5cf6',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Space Grotesk', 'system-ui', 'sans-serif'],
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
        'scan': 'scan 2s linear infinite',
        'radar': 'radar 3s linear infinite',
        'blink': 'blink 1s step-end infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        glow: {
          '0%': { boxShadow: '0 0 5px rgba(255, 62, 37, 0.5)' },
          '100%': { boxShadow: '0 0 30px rgba(255, 62, 37, 0.9)' },
        },
        scan: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100%)' },
        },
        radar: {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        blink: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0' },
        }
      },
      backgroundImage: {
        'grid-pattern': "linear-gradient(rgba(255,62,37,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,62,37,0.05) 1px, transparent 1px)",
        'hero-gradient': 'radial-gradient(ellipse at top, #1e1e30 0%, #0a0a0f 70%)',
        'card-gradient': 'linear-gradient(135deg, rgba(255,62,37,0.1) 0%, rgba(139,92,246,0.05) 100%)',
      },
    },
  },
  plugins: [],
}
