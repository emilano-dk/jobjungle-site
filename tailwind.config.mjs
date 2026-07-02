/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,ts,tsx}'],
  theme: {
    extend: {
      // Same palette as the JobJungle app for a consistent brand.
      colors: {
        ink: '#1A1A14',
        cream: '#F9F8F5',
        brand: '#0057FF',
        muted: '#9A9A80',
        line: '#E5E3D8',
        sand: '#F2F0E8',
      },
      fontFamily: {
        sans: ['Sora', 'system-ui', '-apple-system', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
