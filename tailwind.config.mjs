/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}", "*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      fontFamily: {
        'inter': ['Inter', 'sans-serif'],
      },
      colors: {
        'brand-red': '#FF4E50',
        'brand-orange': '#FC913A',
        'brand-yellow': '#F9D423',
        'brand-green': '#4CAF50',
        'brand-blue': '#1E90FF',
        'brand-purple': '#9C27B0',
        'brand-indigo': '#4338CA'
      }
    },
  },
  plugins: [],
}
