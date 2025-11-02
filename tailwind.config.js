/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}", // React में सभी files
  ],
  theme: {
    extend: {
      colors: {
        background: 'oklch(0.98 0.005 184)',
        foreground: 'oklch(0.15 0.01 184)',
        primary: 'oklch(0.82 0.18 100)',
        'primary-foreground': 'oklch(0.15 0.01 184)',
        secondary: 'oklch(0.25 0.08 242)',
        'secondary-foreground': 'oklch(0.98 0 0)',
        accent: 'oklch(0.88 0.2 95)',
        'accent-foreground': 'oklch(0.15 0.01 184)',
      },
      borderRadius: {
        DEFAULT: '0.625rem',
      },
    },
  },
  plugins: [],
};
