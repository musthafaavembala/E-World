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
          bg: "#FFFFFF",
          surface: "#F9F9F6",
          surfaceAlt: "#F2F2EC",
          dark: "#181816",
          muted: "#62625C",
          border: "#E4E4DE",
          accent: "#173B30",
          accentHover: "#102B22",
          accentSoft: "#EDF3F0",
          accentText: "#173B30",
        },
      },
      fontFamily: {
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', 'Inter', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
      },
      boxShadow: {
        'subtle': '0 1px 2px rgba(24, 24, 22, 0.04)',
        'card': '0 6px 20px -12px rgba(24, 24, 22, 0.08)',
        'card-hover': '0 12px 28px -12px rgba(24, 24, 22, 0.1)',
      },
    },
  },
  plugins: [],
}
