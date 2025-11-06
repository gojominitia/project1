/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // You can extend colors here if needed
      },
      animation: {
        // Custom animations can be added here
      },
      fontFamily: {
        // Custom font families can be added here
      },
    },
  },
  plugins: [
    // Add any Tailwind plugins here
  ],
}
