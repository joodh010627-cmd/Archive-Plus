/** @type {import('tailwindcss').Config} */

/*
 * Tokens are a direct port of DESIGN-nike.md. Names match the design doc
 * one-for-one so a token in the spec maps to exactly one Tailwind class —
 * `{colors.soft-cloud}` -> `bg-cloud`, `{rounded.lg}` -> `rounded-pill`, etc.
 */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        /* UI + Korean body. Inter is the doc's substitute; Pretendard carries 한글. */
        sans: ['Pretendard Variable', 'Pretendard', 'Inter', 'system-ui', 'sans-serif'],
        /* The doc's open-source stand-in for Nike Futura ND, display tier only. */
        display: ['Bebas Neue', 'Pretendard Variable', 'Impact', 'sans-serif'],
      },
      colors: {
        ink: '#111111',
        charcoal: '#39393b',
        ash: '#4b4b4d',
        mute: '#707072',
        stone: '#9e9ea0',
        hairline: {
          DEFAULT: '#cacacb',
          soft: '#e5e5e5',
        },
        canvas: '#ffffff',
        cloud: '#f5f5f5',
        sale: {
          DEFAULT: '#d30005',
          deep: '#780700',
        },
        success: {
          DEFAULT: '#007d48',
          bright: '#1eaa52',
        },
        info: {
          DEFAULT: '#1151ff',
          deep: '#0034e3',
        },
        /* Category tints — chips, soft tiles and editorial art only. Never chrome. */
        tint: {
          pink: '#ed1aa0',
          'pink-soft': '#ffb0dd',
          'pink-deep': '#4c012d',
          'purple-soft': '#beaffd',
          'purple-pale': '#d6d1ff',
          teal: '#0a7281',
        },
      },
      borderRadius: {
        card: '0px',
        avatar: '18px',
        field: '24px',
        pill: '30px',
      },
      spacing: {
        xxs: '2px',
        xs: '4px',
        sm: '8px',
        md: '12px',
        lg: '18px',
        xl: '24px',
        xxl: '30px',
        section: '48px',
      },
      maxWidth: {
        shell: '1440px',
      },
      boxShadow: {
        /* Level 2 — the only "elevation" the system allows. */
        'inset-hairline': 'inset 0 -1px 0 #e5e5e5',
      },
      transitionTimingFunction: {
        smooth: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      keyframes: {
        marquee: {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(-50%)' },
        },
        'drawer-in': {
          from: { transform: 'translateX(-100%)' },
          to: { transform: 'translateX(0)' },
        },
        'fade-in': {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
      },
      animation: {
        marquee: 'marquee 40s linear infinite',
        'drawer-in': 'drawer-in 320ms cubic-bezier(0.22, 1, 0.36, 1) both',
        'fade-in': 'fade-in 240ms ease-out both',
      },
    },
  },
  plugins: [],
};
