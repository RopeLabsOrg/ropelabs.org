import typography from '@tailwindcss/typography'

export default {
  content: ['scripts/**/*.html'],
  theme: {
    extend: {
      colors: {
        page: '#f7f3ea',
        ink: '#1a2332',
        muted: '#5a6372',
        primary: '#5f6b3a',
        'primary-hover': '#4d5730',
        secondary: '#2c4a6b',
        danger: '#8a2a2a',
        brand: '#1a2332',
        accent: '#5f6b3a',
        rope: '#5f6b3a',
      },
    },
  },
  plugins: [typography],
}
