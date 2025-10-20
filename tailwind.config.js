/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'text-primary': '#171717',
        'text-secondary': '#525252',
        'bg-primary': '#ffffff',
        'bg-secondary': '#f5f5f5',
        'accent-primary': '#ff5f6d',
        'accent-secondary': '#ffc371',
        'gradient-start': '#ff5f6d',
        'gradient-end': '#ffc371',
        'custom-magenta': '#ff00ff',
      },
      backgroundImage: {
        'gradient': 'linear-gradient(to right, var(--gradient-start), var(--gradient-end))',
      },
    },
  },
  plugins: [],
}