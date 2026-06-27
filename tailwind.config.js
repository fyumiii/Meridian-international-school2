/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    container: false,
    extend: {
      colors: {
        navy: {
          50: '#EEF2F6',
          100: '#D7E1EA',
          200: '#B0C3D6',
          300: '#88A5C1',
          400: '#5D80A0',
          500: '#3D5F7E',
          600: '#294A68',
          700: '#1B3554',
          800: '#102643',
          900: '#0C2340',
          950: '#071527',
        },
        gold: {
          50: '#FBF6EC',
          100: '#F3E6C7',
          200: '#E7CD8F',
          300: '#D8B566',
          400: '#C9A24E',
          500: '#BC8F4A',
          600: '#A1753B',
          700: '#835D30',
          800: '#654728',
          900: '#4A331E',
        },
        mist: {
          50: '#F1F6FA',
          100: '#DCE9F2',
          200: '#B9D2E5',
          300: '#97BBD8',
          400: '#7FA6C9',
          500: '#6993BC',
          600: '#517AA3',
          700: '#3E6184',
          800: '#2F4A66',
          900: '#233A50',
        },
        ink: {
          50: '#F4F5F6',
          100: '#E5E8EB',
          400: '#6B7686',
          600: '#3A4452',
          800: '#222B36',
          900: '#171E26',
        },
        paper: {
          50: '#FDFCF9',
          DEFAULT: '#FAF7F0',
          100: '#F4EFE4',
          200: '#ECE4D3',
        },
      },
      fontFamily: {
        display: ['"Fraunces"', 'serif'],
        sans: ['"Inter"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'monospace'],
      },
      letterSpacing: {
        widest2: '0.28em',
      },
      maxWidth: {
        prose: '40rem',
      },
      backgroundImage: {
        'compass-lines': 'radial-gradient(circle at 1px 1px, rgba(12,35,64,0.08) 1px, transparent 0)',
      },
    },
  },
  plugins: [],
}
