/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{vue,js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        'lp-white': 'var(--lp-c-white)',
        'lp-black': 'var(--lp-c-black)',
        'lp-primary': 'var(--lp-c-primary)',
        'lp-secondary': 'var(--lp-c-secondary)',
        'lp-accent-cyan': 'var(--lp-c-accent-cyan)',
        'lp-accent-coral': 'var(--lp-c-accent-coral)',
        'lp-accent-lightgray': 'var(--lp-c-accent-lightgray)',
        'lp-accent-darkgray': 'var(--lp-c-accent-darkgray)',
        'lp-accent-gold': 'var(--lp-c-accent-gold)',
      },
    },
  },
  plugins: [],
}
