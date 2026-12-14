/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        obsidian: {
          DEFAULT: '#0A0A0C',
          surface: '#141418',
          elevated: '#1C1C22',
        },
        canvas: 'var(--color-background)',
        surface: {
          DEFAULT: 'var(--color-surface)',
          subtle: 'var(--color-surface-subtle)',
          elevated: 'var(--color-surface-elevated)',
          light: '#F5F5F7',
          dark: '#141418',
          glass: 'var(--color-nav-glass)',
        },
        ink: {
          DEFAULT: 'var(--color-foreground)',
          secondary: 'var(--color-ink-secondary)',
          muted: 'var(--color-muted)',
        },
        hairline: {
          DEFAULT: 'var(--color-hairline)',
        },
        foreground: 'var(--color-foreground)',
        background: 'var(--color-background)',
        primary: {
          DEFAULT: 'var(--color-primary)',
          hover: 'var(--color-primary-dark)',
          glow: '#14B8A6',
          soft: '#2DD4BF',
          50: '#F0FDFA',
          100: '#CCFBF1',
          200: '#99F6E4',
          300: '#5EEAD4',
          400: '#2DD4BF',
          500: '#14B8A6',
          600: '#0D9488',
          700: '#0F766E',
          800: '#115E59',
          900: '#134E4A',
        },
        neutral: {
          50: '#FAFAFC',
          100: '#F5F5F7',
          200: '#E5E5EA',
          300: '#D2D2D7',
          400: '#A1A1A6',
          500: '#86868B',
          600: '#6E6E73',
          700: '#424245',
          800: '#1D1D1F',
          900: '#0A0A0C',
        },
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        apple: ['Plus Jakarta Sans', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        display: ['Plus Jakarta Sans', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        serif: ['Fraunces', 'Georgia', 'serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      transitionDuration: {
        apple: '180ms',
        'apple-slow': '320ms',
      },
      transitionTimingFunction: {
        apple: 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
      boxShadow: {
        apple: '0 1px 2px rgba(0, 0, 0, 0.04), 0 4px 16px rgba(0, 0, 0, 0.04)',
        'apple-lg': '0 4px 24px rgba(0, 0, 0, 0.07)',
        'apple-xl': '0 16px 40px rgba(0, 0, 0, 0.12)',
      },
      borderRadius: {
        'apple-sm': '8px',
        apple: '12px',
        'apple-lg': '16px',
        'apple-xl': '20px',
        'apple-2xl': '24px',
      },
    },
  },
  plugins: [
    require('@headlessui/tailwindcss'),
  ],
};
