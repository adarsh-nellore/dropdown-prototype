/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        'default-font': 'rgb(23 23 23)',
        'subtext-color': 'rgb(115 115 115)',
        'neutral-border': 'rgb(229 229 229)',
        'default-background': 'rgb(255 255 255)',
        'neutral-50': 'rgb(250 250 250)',
        'neutral-100': 'rgb(245 245 245)',
        'neutral-700': 'rgb(64 64 64)',
      },
      fontFamily: {
        body: ['Inter', 'system-ui', 'sans-serif'],
        caption: ['Inter', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        body: ['14px', { lineHeight: '20px', fontWeight: '400' }],
        caption: ['12px', { lineHeight: '16px', fontWeight: '400' }],
      },
      boxShadow: {
        overlay:
          '0 12px 32px -4px rgb(0 0 0 / 0.08), 0 4px 8px -2px rgb(0 0 0 / 0.08)',
      },
      borderRadius: { md: '8px' },
    },
  },
  plugins: [],
};
