import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'rvu-navy': 'rgb(35, 48, 57)',
        'rvu-gold': 'rgb(215, 172, 84)',
        'rvu-dark': 'rgb(55, 52, 53)',
        'rvu-black': '#000000',
        'rvu-muted-gold': 'rgba(215, 172, 84, 0.6)',
        'rvu-muted-gray': 'rgba(255, 255, 255, 0.4)',
        'rvu-green': '#10b981',
        'rvu-green-glow': 'rgba(16, 185, 129, 0.3)',
      },
      fontFamily: {
        sans: ['var(--font-cantarell)', 'sans-serif'],
        display: ['var(--font-playfair)', 'serif'],
      },
    },
  },
  plugins: [],
}
export default config
