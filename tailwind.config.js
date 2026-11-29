/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Matched to Ludo333 in-app navy background
        primary: '#12153A',
        secondary: '#1A1F55',
        accent: '#FFC933',
        card: '#242B68',
        cta: '#FF8A45',
        'cta-icon': '#FF5C2B',
      },
    },
  },
  plugins: [],
}
