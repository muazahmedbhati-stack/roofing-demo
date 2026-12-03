/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        limestone: {
          50: '#FFFFFF',
          100: '#F7F7F6',
          200: '#F1F2F0',
          300: '#E5E7E4',
          400: '#D1D4CF',
          500: '#B2B7B0',
        },
        carbon: {
          950: '#0C0E10',
          900: '#13161A',
          850: '#1A1E23',
          800: '#242930',
          700: '#353C44',
          600: '#4B535D',
          500: '#68717C',
        },
        copper: {
          50: '#FFF8EE',
          100: '#FDECD2',
          200: '#F8CE8D',
          300: '#F1B052',
          400: '#E59A3C',
          500: '#C9711E',
          600: '#B25712',
          700: '#8C410D',
        },
        stone: {
          100: '#F4F5F6',
          200: '#E2E4E7',
          300: '#C5C9CE',
          400: '#9BA2AA',
          500: '#646C75',
          600: '#454C54',
        },
        chalk: {
          DEFAULT: '#FFFFFF',
          100: '#FFFFFF',
          200: '#FAFBFB',
          300: '#F2F3F4',
        }
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
      },
      maxWidth: {
        'site': '1360px',
      },
      boxShadow: {
        'editorial': '0 20px 44px -16px rgba(12, 14, 16, 0.08), 0 0 0 1px rgba(12, 14, 16, 0.06)',
        'fine': '0 10px 26px -10px rgba(12, 14, 16, 0.06)',
        'obsidian-lg': '0 28px 64px -20px rgba(0, 0, 0, 0.5)',
      },
    },
  },
  plugins: [],
}
