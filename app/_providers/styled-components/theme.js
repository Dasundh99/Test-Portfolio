export const theme = {
  colors: {
    border: 'hsl(var(--border))',
    input: 'hsl(var(--input))',
    ring: 'hsl(var(--ring))',
    background: 'hsl(var(--background))',
    foreground: 'hsl(var(--foreground))',
    primary: {
      DEFAULT: 'hsl(var(--primary))',
      foreground: 'hsl(var(--primary-foreground))',
    },
    secondary: {
      DEFAULT: 'hsl(var(--secondary))',
      foreground: 'hsl(var(--secondary-foreground))',
    },
    destructive: {
      DEFAULT: 'hsl(var(--destructive))',
      foreground: 'hsl(var(--destructive-foreground))',
    },
    muted: {
      DEFAULT: 'hsl(var(--muted))',
      foreground: 'hsl(var(--muted-foreground))',
    },
    accent: {
      DEFAULT: 'hsl(var(--accent))',
      foreground: 'hsl(var(--accent-foreground))',
    },
    popover: {
      DEFAULT: 'hsl(var(--popover))',
      foreground: 'hsl(var(--popover-foreground))',
    },
    card: {
      DEFAULT: 'hsl(var(--card))',
      foreground: 'hsl(var(--card-foreground))',
    },
  },
  borderRadius: {
    lg: 'var(--radius)',
    md: 'calc(var(--radius) - 2px)',
    sm: 'calc(var(--radius) - 4px)',
  },
  boxShadow: {
    soft: '0 1px 2px rgb(23 23 23 / 4%), 0 12px 32px rgb(23 23 23 / 6%)',
    medium: '0 8px 24px rgb(23 23 23 / 10%), 0 2px 8px rgb(23 23 23 / 6%)',
    strong: '0 24px 64px rgb(23 23 23 / 16%)',
  },
  fontFamily: {
    inter: ['var(--font-inter)', 'sans-serif'],
  },
  transitionDuration: {
    1500: '1500ms',
    2000: '2000ms',
    2500: '2500ms',
    3000: '3000ms',
  },
  transitionTimingFunction: {
    'in-expo': 'cubic-bezier(0.1, 0, 0.3, 1)',
  },
  breakpoints: {
    xs: '320px',
    sm: '640px',
    md: '768px',
    lg: '1024px',
    xl: '1280px',
    container: '1800px',
    '2xl': '1536px',
  },
};
