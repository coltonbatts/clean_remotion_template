import {Easing} from 'remotion';

export const tokens = {
  colors: {
    bg: '#0f1115',
    surface: '#171b23',
    textPrimary: '#f3f5f8',
    textSecondary: '#c4ccd7',
    accent: '#4f8cff',
    border: '#2a3341'
  },
  font: {
    family: 'system-ui, -apple-system, Segoe UI, Roboto, sans-serif',
    size: {
      sm: 18,
      md: 28,
      lg: 56,
      xl: 92
    },
    weight: {
      regular: 400,
      medium: 500,
      semibold: 600,
      bold: 700,
      heavy: 800
    }
  },
  spacing: {
    xs: 8,
    sm: 12,
    md: 20,
    lg: 32,
    xl: 48,
    xxl: 72
  },
  duration: {
    fast: 12,
    normal: 20,
    slow: 32,
    loop: 120
  },
  easing: {
    enter: Easing.bezier(0.22, 1, 0.36, 1),
    soft: Easing.bezier(0.4, 0, 0.2, 1)
  },
  radius: {
    sm: 8,
    md: 14,
    lg: 18
  }
} as const;
