export default {
  content: ['scripts/**/*.html'],
  theme: {
    extend: {
      colors: {
        page: '#f7f3ea',
        ink: '#1a2332',
        muted: '#5a6372',
        primary: '#623b20',
        'primary-hover': '#4a2c17',
        secondary: '#2c4a6b',
        danger: '#8a2a2a',
        brand: '#1a2332',
        accent: '#623b20',
        rope: '#623b20',
      },
      maxWidth: {
        // The 59ch measure plus the emoji margin and page padding
        page: 'calc(59ch + 6.5rem)',
      },
    },
  },
  plugins: [],
}
