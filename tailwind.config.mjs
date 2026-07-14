/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,ts,tsx,md,mdx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: '#f8fafc',
          soft: '#cbd5e1',
          muted: '#94a3b8',
        },
        accent: {
          DEFAULT: '#ef4444',
          dark: '#f97316',
        },
        signal: {
          DEFAULT: '#22c55e',
          cool: '#38bdf8',
          violet: '#a78bfa',
        },
        panel: '#111827',
        night: '#07090f',
        line: 'rgba(148, 163, 184, 0.18)',
      },
      fontFamily: {
        sans: [
          'Inter var',
          'Inter',
          'ui-sans-serif',
          'system-ui',
          '-apple-system',
          'Segoe UI',
          'Roboto',
          'Helvetica Neue',
          'Arial',
          'sans-serif',
        ],
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      maxWidth: {
        content: '72rem',
      },
    },
  },
  plugins: [],
};
