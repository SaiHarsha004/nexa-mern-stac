/** @type {import('tailwindcss').Config} */
import { colors, typography, spacing } from './src/styles/design-tokens.js';
import forms from '@tailwindcss/forms';
import tailwindTypography from '@tailwindcss/typography';

export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors,
      fontFamily: typography.fontFamily,
      container: spacing.container,
    },
  },
  plugins: [
    forms,
    tailwindTypography,
  ],
}
