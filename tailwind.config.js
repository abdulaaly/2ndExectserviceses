/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        'primary': ['Inter', 'sans-serif'], // Aeonik alternative
        'secondary': ['Poppins', 'sans-serif'],
      },
      colors: {
        primary: '#f91101',
        secondary: '#000000',
        accent: '#ffffff',
        gray: {
          50: '#f9fafb',
          100: '#f3f4f6',
          200: '#e5e7eb',
          300: '#d1d5db',
          400: '#9ca3af',
          500: '#6b7280',
          600: '#4b5563',
          700: '#374151',
          800: '#1f2937',
          900: '#111827',
        }
      },
      boxShadow: {
        'glow-primary': '0 0 15px 5px rgba(249, 17, 1, 0.4)',
        'glow-primary-lg': '0 0 25px 10px rgba(249, 17, 1, 0.5)',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.6s ease-out',
        'slide-down': 'slideDown 0.6s ease-out',
        'slide-left': 'slideLeft 0.6s ease-out',
        'slide-right': 'slideRight 0.6s ease-out',
        'bounce-slow': 'bounce 3s infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
        'aurora': 'aurora 60s linear infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(100px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        slideDown: {
          '0%': { transform: 'translateY(-100px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        slideLeft: {
          '0%': { transform: 'translateX(100px)', opacity: '0' },
          '100%': { transform: 'translateX(0)', opacity: '1' },
        },
        slideRight: {
          '0%': { transform: 'translateX(-100px)', opacity: '0' },
          '100%': { transform: 'translateX(0)', opacity: '1' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        glow: {
          'from': { 'box-shadow': '0 0 10px 2px rgba(249, 17, 1, 0.5)' },
          'to': { 'box-shadow': '0 0 25px 10px rgba(249, 17, 1, 0.7)' },
        },
        aurora: {
          from: { 'background-position': '0% 50%' },
          to: { 'background-position': '200% 50%' },
        },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
        'hero-gradient': 'linear-gradient(135deg, rgba(249, 17, 1, 0.1) 0%, rgba(0, 0, 0, 0.8) 100%)',
        'service-gradient': 'linear-gradient(135deg, rgba(249, 17, 1, 0.05) 0%, rgba(0, 0, 0, 0.95) 100%)',
        'premium-gradient': 'linear-gradient(180deg, #111827 0%, #000000 50%, #1a0200 100%)',
        'hero-overlay': 'radial-gradient(ellipse at center, rgba(0,0,0,0.4) 0%, rgba(0,0,0,0.9) 100%)',
        'card-glow-gradient': 'radial-gradient(circle at 50% 0%, rgba(249, 17, 1, 0.25) 0%, rgba(249, 17, 1, 0) 50%)',
      }
    },
  },
  plugins: [],
};
