import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'sv-dark': '#101018',
        'sv-surface': '#181824',
        'sv-elevated': '#202030',
        'sv-violet': '#8B5CF6',
        'sv-lime': '#C4F82A',
        'sv-text': '#F1F5F9',
        'sv-text-secondary': '#94A3B8',
        'sv-success': '#22C55E',
        'sv-error': '#EF4444',
        'sv-warning': '#F59E0B',
      },
      backgroundImage: {
        'gradient-violet': 'linear-gradient(135deg, #8B5CF6 0%, #6366F1 100%)',
        'gradient-lime': 'linear-gradient(135deg, #C4F82A 0%, #84CC16 100%)',
      },
      fontFamily: {
        sans: ['system-ui', 'sans-serif'],
        mono: ['Fira Code', 'monospace'],
      },
    },
  },
  plugins: [],
}
export default config
