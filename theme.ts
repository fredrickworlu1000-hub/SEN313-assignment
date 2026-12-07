// Task 4: design tokens
export const theme = {
  colors: {
    primary: '#4F46E5',
    onPrimary: '#FFFFFF',
    background: '#F3F4F6',
    surface: '#FFFFFF',
    text: '#111827',
    muted: '#6B7280',
    success: '#16A34A',
  },
  spacing: { xs: 4, sm: 8, md: 16, lg: 24, xl: 32 },
  radius: { sm: 4, md: 8, lg: 16 },
  typography: {
    body: { fontSize: 16 },
    caption: { fontSize: 12 },
    title: { fontSize: 22, fontWeight: '700' as const },
  },
};
export type Theme = typeof theme;
