tailwind.config = {
  theme: {
    extend: {
      colors: {
          background: '#111111',
          accent: '#00ff94',
          accentLight: '#59ffb9',
          accentCyan: '#64fcd9',
          accentPale: '#93ffd0',
          greenDark: '#00372b',
      },
      fontFamily: {
          mono: ['"IBM Plex Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'Monaco', 'Consolas', '"Liberation Mono"', '"Courier New"', 'monospace'],
      },
      spacing: {
          '128': '32rem',
      },
      screens: {
          'sm': '36em',   // 576px
          'md': '48em',   // 768px
          'lg': '62em',   // 992px
          'xl': '75em',   // 1200px
          '2xl': '87.5em', // 1400px
      }
    }
  }
}
