import defaultTheme from 'tailwindcss/defaultTheme';

const config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
    './pages/**/*.{js,ts,jsx,tsx}',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        lms: {
          50: '#f8f3ff',
          100: '#f1e8ff',
          200: '#e2ccff',
          300: '#c79bff',
          400: '#9a5eff',
          500: '#7C3AED',
          600: '#6a2bd3',
          700: '#532093',
          800: '#3f166d',
          900: '#29103f',
        },
        lmsAccent: '#FF7A59',
      },
      fontFamily: {
        sans: ['Poppins', ...defaultTheme.fontFamily.sans],
      },
    },
  },
  plugins: [require('@tailwindcss/forms')],
};

export default config;
