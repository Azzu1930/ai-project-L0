/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cyber: {
          dark: '#030712',      // Deep slate / pitch black
          darker: '#020617',    // Even darker black for rails
          card: '#0f172a',      // Slate-900 for cards
          glass: 'rgba(15, 23, 42, 0.45)', // Glassmorphism background
          border: 'rgba(16, 185, 129, 0.15)', // Emerald-tinged cyber borders
          glow: 'rgba(6, 182, 212, 0.25)', // Cyan-tinged cyber glows
        }
      },
      fontFamily: {
        sans: ['Outfit', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      boxShadow: {
        'cyber-cyan': '0 0 15px -3px rgba(6, 182, 212, 0.25)',
        'cyber-emerald': '0 0 15px -3px rgba(16, 185, 129, 0.25)',
        'cyber-glass': '0 8px 32px 0 rgba(0, 0, 0, 0.37)',
      },
      backgroundImage: {
        'cyber-gradient': 'linear-gradient(135deg, #090d16 0%, #030712 100%)',
        'emerald-cyan': 'linear-gradient(to right, #10b981, #06b6d4)',
      },
      animation: {
        'pulse-glow': 'pulseGlow 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'fade-in': 'fadeIn 0.5s ease-out forwards',
        'slide-up': 'slideUp 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards',
      },
      keyframes: {
        pulseGlow: {
          '0%, 100%': { opacity: '0.6', filter: 'drop-shadow(0 0 2px rgba(6, 182, 212, 0.2))' },
          '50%': { opacity: '1', filter: 'drop-shadow(0 0 8px rgba(16, 185, 129, 0.4))' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(12px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        }
      }
    },
  },
  plugins: [],
}
