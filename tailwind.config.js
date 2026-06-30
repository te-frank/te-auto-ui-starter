/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Company design tokens
        primary: {
          DEFAULT: '#E98300',
          hover: '#2E4957',
        },
        danger: '#BC1F00',
        success: '#8FB838',
        warning: '#F59E0B',
        neutral: {
          50: '#D9D8D6',
          100: '#BFBFBF',
          500: '#747678',
          900: '#333333',
        },
        // shadcn CSS variable tokens (used by ui/ components for focus rings etc.)
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))',
        },
      },
      fontFamily: {
        sans: ['Inter', 'PingFang SC', 'sans-serif'],
      },
      borderRadius: {
        md: '6px',
        lg: '8px',
      },
    },
  },
  plugins: [],
}
