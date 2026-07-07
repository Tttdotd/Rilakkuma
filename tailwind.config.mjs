/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        fresh: {
          paper: '#F8FBFF',
          ink: '#1F2937',
          muted: '#64748B',
          orange: '#F59E0B',
          sky: '#38BDF8',
          mint: '#86EFAC',
          cream: '#FFF7ED',
          blue: '#EFF6FF',
          green: '#F0FDF4',
        },
      },
      boxShadow: {
        soft: '0 24px 70px rgba(56, 189, 248, 0.12)',
        card: '0 16px 40px rgba(31, 41, 55, 0.06)',
      },
      fontFamily: {
        sans: ['LXGW WenKai', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
