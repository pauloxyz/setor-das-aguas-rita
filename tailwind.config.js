/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        sand: {
          50: '#FAF8F5',
          100: '#F3EFE7',
          200: '#E8E2D5',
          300: '#DDD5C4',
          400: '#C7BBA4',
        },
        forest: {
          950: '#0E1513',
          900: '#182421',
          800: '#22312D',
          700: '#2E413C',
          600: '#3D544E',
        },
        mineral: {
          400: '#869A8E',
          500: '#66796E',
          600: '#52635A',
          700: '#414E47',
        },
        terracotta: {
          300: '#D28A65',
          400: '#C67B54',
          500: '#B96A43',
          600: '#A15732',
          700: '#854524',
        },
        charcoal: {
          DEFAULT: '#1C1C1A',
          light: '#353531',
          muted: '#63635E',
          subtle: '#8F8F89',
        },
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', '-apple-system', 'sans-serif'],
        display: ['Syne', 'Plus Jakarta Sans', 'sans-serif'],
        serif: ['Instrument Serif', 'Cormorant Garamond', 'serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      letterSpacing: {
        'tightest': '-0.04em',
        'architectural': '0.18em',
        'monumental': '0.28em',
      },
      lineHeight: {
        'monumental': '0.95',
      },
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
        '30': '7.5rem',
      },
    },
  },
  plugins: [],
}
