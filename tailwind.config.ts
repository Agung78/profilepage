import type { Config } from 'tailwindcss';

/* Field-report palette: warm paper, ink, one vermilion accent.
   Text contrast >= 5:1 on both paper (#EEE9DE) and paper-deep (#E3DDCE);
   paper 15:1 and flare-bright 5.4:1 on ink. */
const config: Config = {
  content: ['./components/**/*.{js,ts,jsx,tsx,mdx}', './app/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      transitionTimingFunction: {
        'out-quart': 'cubic-bezier(0.25, 1, 0.5, 1)',
        'out-expo': 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['var(--font-display)', 'Georgia', 'serif'],
        mono: ['var(--font-mono)', 'ui-monospace', 'monospace'],
      },
      colors: {
        paper: {
          DEFAULT: '#EEE9DE',
          deep: '#E3DDCE',
          soft: '#D6CFC0',
          mute: '#B3AC9B',
        },
        ink: { DEFAULT: '#17150F', soft: '#3B372E', raised: '#24211A' },
        mute: '#5D574E',
        line: '#CFC8B6',
        flare: { DEFAULT: '#A62E16', bright: '#E8603B' },
      },
    },
  },
  plugins: [],
};
export default config;
