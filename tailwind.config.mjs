// tailwind.config.mjs
import { join } from 'path';
/** @type {import('tailwindcss').Config} */
const config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: '#0B0B0B', // Obsidian Black
        secondary: '#4A80FF', // Electric Blue
        surface: '#F9F9F9', // Light Gray
        "surface-dim": '#DADADA',
        "on-primary": '#FFFFFF',
        "on-surface": '#1A1C1C',
        "on-secondary": '#FFFFFF',
        "background": '#F9F9F9',
        "white": '#FFFFFF',
        "black": '#000000',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      spacing: {
        1: '8px',
        2: '16px',
        3: '24px',
        4: '32px',
        6: '48px',
        8: '64px',
        12: '96px',
        15: '120px',
      },
      borderRadius: {
        sm: '2px',
        DEFAULT: '4px',
        md: '6px',
        lg: '8px',
        full: '9999px',
      },
    },
  },
  plugins: [],
};
export default config;
