import forms from '@tailwindcss/forms';
import containerQueries from '@tailwindcss/container-queries';

/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      "colors": {
          "on-primary-container": "#e3dbff",
          "on-surface": "#1b1c1c",
          "primary-fixed": "#e6deff",
          "on-secondary-fixed-variant": "#891e00",
          "surface": "#fbf9f8",
          "on-tertiary": "#ffffff",
          "secondary": "#af300c",
          "surface-container-low": "#f5f3f2",
          "on-surface-variant": "#484456",
          "inverse-primary": "#cabeff",
          "on-primary": "#ffffff",
          "secondary-fixed": "#ffdbd2",
          "error-container": "#ffdad6",
          "surface-container-high": "#eae8e7",
          "on-secondary-fixed": "#3c0800",
          "inverse-surface": "#303030",
          "on-error": "#ffffff",
          "surface-container-highest": "#e4e2e1",
          "surface-container": "#f0eded",
          "secondary-container": "#fe6941",
          "on-primary-fixed": "#1c0062",
          "surface-variant": "#e4e2e1",
          "outline-variant": "#c9c3da",
          "surface-tint": "#602cfa",
          "on-tertiary-fixed-variant": "#474747",
          "inverse-on-surface": "#f3f0f0",
          "primary-container": "#6534ff",
          "tertiary-fixed": "#e4e2e1",
          "primary": "#4c00e2",
          "surface-container-lowest": "#ffffff",
          "surface-dim": "#dcd9d9",
          "tertiary-container": "#636363",
          "error": "#ba1a1a",
          "tertiary": "#4b4b4b",
          "on-tertiary-fixed": "#1b1c1c",
          "on-secondary-container": "#611300",
          "surface-bright": "#fbf9f8",
          "on-primary-fixed-variant": "#4800d6",
          "on-secondary": "#ffffff",
          "background": "#fbf9f8",
          "on-error-container": "#93000a",
          "tertiary-fixed-dim": "#c8c6c6",
          "outline": "#797488",
          "primary-fixed-dim": "#cabeff",
          "secondary-fixed-dim": "#ffb4a1",
          "on-tertiary-container": "#e2dfdf",
          "on-background": "#1b1c1c"
      },
      "borderRadius": {
          "DEFAULT": "0.125rem",
          "lg": "0.25rem",
          "xl": "0.5rem",
          "full": "0.75rem"
      },
      "fontFamily": {
          "headline": ["Manrope"],
          "body": ["Inter"],
          "label": ["Inter"]
      }
    },
  },
  plugins: [
    forms,
    containerQueries,
  ],
}

