/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(270, 20%, 8%)',
        text: 'hsl(0, 0%, 98%)',
        accent: 'hsl(160, 70%, 50%)',
        border: 'hsl(270, 10%, 22%)',
        danger: 'hsl(0, 85%, 60%)',
        primary: 'hsl(280, 85%, 55%)',
        success: 'hsl(142, 70%, 50%)',
        surface: 'hsl(270, 15%, 12%)',
        warning: 'hsl(45, 95%, 60%)',
        textMuted: 'hsl(0, 0%, 65%)',
        accentDark: 'hsl(160, 70%, 35%)',
        primaryDark: 'hsl(280, 85%, 40%)',
        surfaceHover: 'hsl(270, 15%, 16%)',
      },
      borderRadius: {
        'lg': '20px',
        'md': '12px',
        'sm': '8px',
      },
      boxShadow: {
        'card': '0 4px 20px hsla(280, 85%, 15%, 0.4)',
        'glow': '0 0 24px hsla(160, 70%, 50%, 0.3)',
        'cardHover': '0 8px 32px hsla(280, 85%, 25%, 0.6)',
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '16px',
        'lg': '24px',
        'xl': '40px',
      },
      transitionDuration: {
        'fast': '200ms',
        'base': '300ms',
        'slow': '500ms',
        'instant': '100ms',
      },
      animation: {
        'pulse-glow': 'pulse-glow 1.5s ease-in-out infinite',
        'slide-up': 'slide-up 0.3s ease-out',
        'battle-pulse': 'battle-pulse 2s ease-in-out infinite',
      },
      keyframes: {
        'pulse-glow': {
          '0%, 100%': { boxShadow: '0 4px 20px hsla(280, 85%, 15%, 0.4)' },
          '50%': { boxShadow: '0 0 24px hsla(160, 70%, 50%, 0.3)' },
        },
        'slide-up': {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        'battle-pulse': {
          '0%, 100%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(1.05)' },
        },
      },
    },
  },
  plugins: [],
}