import type { Config } from 'tailwindcss';

// Tokens come from docs/125-design-system-v1.1.0.md, "Sales Module" section.
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        header: { DEFAULT: '#6366F1', dark: '#4F46E5' },
        ink: '#000000',
        text: '#111827',
        muted: { DEFAULT: '#9CA3AF', strong: '#6B7280' },
        price: { DEFAULT: '#4CAF70', text: '#2F8F50' },
        line: '#D1D5DB',
        surface: '#FFFFFF',
        shell: '#F3F4F6',
      },
      fontFamily: {
        sans: ['"DM Sans"', '"Google Sans"', '"Product Sans"', 'Inter', 'system-ui', 'sans-serif'],
      },
      borderRadius: { card: '16px', field: '12px' },
      minHeight: { touch: '48px' },
      minWidth: { touch: '48px' },
    },
  },
  plugins: [],
} satisfies Config;
