// Uber-style theme: black/white base, minimal accent color, heavy use of whitespace.
export const colors = {
  black: '#000000',
  white: '#FFFFFF',
  background: '#FFFFFF',
  surface: '#F6F6F6',
  border: '#E5E5E5',
  textPrimary: '#000000',
  textSecondary: '#5C5C5C',
  textMuted: '#9B9B9B',
  accent: '#000000',
  success: '#1FA34A',
  danger: '#D6293E',
  warning: '#E5A100',
  overlay: 'rgba(0,0,0,0.4)',
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const radius = {
  sm: 6,
  md: 12,
  lg: 20,
  pill: 999,
};

export const typography = {
  title: { fontSize: 28, fontWeight: '700' as const },
  heading: { fontSize: 20, fontWeight: '700' as const },
  body: { fontSize: 16, fontWeight: '400' as const },
  label: { fontSize: 13, fontWeight: '500' as const },
  caption: { fontSize: 12, fontWeight: '400' as const },
};
