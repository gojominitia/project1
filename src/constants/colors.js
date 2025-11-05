export const COLORS = {
  // Primary Colors
  primary: '#C31313',
  primaryDark: '#a80f0f',
  
  // Background Colors
  background: {
    dark: '#0a0e1a',
    light: '#ffffff'
  },
  
  // Surface Colors
  surface: {
    dark: '#151922',
    light: '#f3f4f6'
  },
  
  // Text Colors
  text: {
    dark: '#ffffff',
    light: '#0a0e1a'
  },
  
  // Muted Colors
  muted: {
    dark: '#9ca3af',
    light: '#6b7280'
  },
  
  // Border Colors
  border: {
    dark: 'rgba(255, 255, 255, 0.1)',
    light: 'rgba(0, 0, 0, 0.1)'
  },
  
  // Accent Colors
  accent: '#C31313',
  bar: '#FFD7BB'
};

export const THEMES = {
  dark: {
    bg: COLORS.background.dark,
    text: COLORS.text.dark,
    accent: COLORS.accent,
    bar: COLORS.bar,
    primary: COLORS.primary,
    surface: COLORS.surface.dark,
    muted: COLORS.muted.dark,
    border: COLORS.border.dark
  },
  light: {
    bg: COLORS.background.light,
    text: COLORS.text.light,
    accent: COLORS.accent,
    bar: COLORS.bar,
    primary: COLORS.primary,
    surface: COLORS.surface.light,
    muted: COLORS.muted.light,
    border: COLORS.border.light
  }
};