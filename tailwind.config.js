/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        // Ensuring Inter is the default sans font
        sans: ['var(--font-inter)', 'Inter', 'sans-serif'],
      },
      colors: {
        // Custom medical-tech palette
        hospital: {
          50: '#f5f7ff',
          100: '#ebf0fe',
          200: '#dae3fd',
          500: '#4f46e5', // Primary Indigo
          600: '#4338ca',
        },
        emergency: '#f43f5e', // Rose-500
        stable: '#10b981',    // Emerald-500
      },
      animation: {
        'pulse-soft': 'pulse-soft 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'radar': 'radar-pulse 2s cubic-bezier(0, 0, 0.2, 1) infinite',
        'float': 'float 3s ease-in-out infinite',
      },
      keyframes: {
        'pulse-soft': {
          '0%, 100%': { transform: 'scale(1)', opacity: '1' },
          '50%': { transform: 'scale(1.05)', opacity: '0.8' },
        },
        'radar-pulse': {
          '0%': { transform: 'scale(1)', opacity: '0.8' },
          '100%': { transform: 'scale(3)', opacity: '0' },
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-5px)' },
        },
      },
      boxShadow: {
        // Custom glows for the patient dots
        'glow-indigo': '0 0 15px -3px rgba(79, 70, 229, 0.4)',
        'glow-emergency': '0 0 15px -3px rgba(244, 63, 94, 0.4)',
        'glow-stable': '0 0 15px -3px rgba(16, 185, 129, 0.4)',
        'glass': '0 8px 32px 0 rgba(31, 38, 135, 0.07)',
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.5rem',
      },
    },
  },
  plugins: [
    // Useful for the "animate-in" classes used in the Dashboard
    require("tailwindcss-animate"),
  ],
};