import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Shared brand foundation — each variant uses these differently
        navy: {
          50: '#eef1f7',
          100: '#d3dae8',
          200: '#a7b4d0',
          300: '#7385b0',
          400: '#4a5d8f',
          500: '#2f4170',
          600: '#22315a',
          700: '#1a2747',
          800: '#121b33',
          900: '#0b1124',
          950: '#060a18',
        },
        gold: {
          50: '#fbf7ec',
          100: '#f4e9c8',
          200: '#e9d18d',
          300: '#dfbb5e',
          400: '#d4a437',
          500: '#c08a23',
          600: '#a06d1c',
          700: '#7d531a',
          800: '#5f3f18',
          900: '#3f2a10',
        },
        cream: {
          50: '#fdfbf6',
          100: '#f8f3e9',
          200: '#efe6d3',
          300: '#e2d3b6',
        },
        ink: '#1c1a17',
        // ---- Flagship system — "Dark Luxe" (near-black navy + glowing gold) ----
        // Token names kept (obsidian/champagne) but values are the navy+gold palette.
        obsidian: {
          950: '#060a18',
          900: '#0b1124',
          850: '#0e1730',
          800: '#121b33',
          700: '#1a2747',
          600: '#22315a',
          500: '#2f4170',
          400: '#4a5d8f',
        },
        champagne: {
          50: '#fbf7ec',
          100: '#f4e9c8',
          200: '#e9d18d',
          300: '#dfbb5e', // primary glowing gold
          400: '#d4a437',
          500: '#c08a23',
          600: '#a06d1c',
          700: '#7d531a',
        },
        pearl: {
          DEFAULT: '#f5f6fa',
          dim: '#c7ccd8',
          muted: '#8b93a6',
        },
        // Subtle per-division accents (used sparingly on obsidian)
        accentMed: '#5bb8b0', // clinical teal
        accentPerfume: '#cf9a87', // rose-bronze
        accentBuild: '#d9a05b', // amber/copper
      },
      fontFamily: {
        // Per-variant layouts set --font-display / --font-body on a wrapper,
        // choosing the Latin or Arabic face based on the active locale.
        display: ['var(--font-display)', 'Georgia', 'serif'],
        body: ['var(--font-body)', 'system-ui', 'sans-serif'],
      },
      maxWidth: {
        '8xl': '88rem',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'glow-pulse': {
          '0%, 100%': { opacity: '0.55' },
          '50%': { opacity: '1' },
        },
        'shimmer': {
          '0%': { backgroundPosition: '200% 0' },
          '100%': { backgroundPosition: '-200% 0' },
        },
        'marquee': {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.7s ease-out both',
        'glow-pulse': 'glow-pulse 4s ease-in-out infinite',
        'shimmer': 'shimmer 6s linear infinite',
        'marquee': 'marquee 30s linear infinite',
      },
    },
  },
  plugins: [],
};

export default config;
