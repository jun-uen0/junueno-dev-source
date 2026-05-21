// Shared styling constants for consistent design across the application

export const LIGHT_COLORS = {
  // Gradients
  cardGradient: 'linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)',
  headerGradient: 'linear-gradient(135deg, #1e293b 0%, #3b82f6 50%, #00a2ff 100%)',
  buttonGradient: 'linear-gradient(135deg, #00a2ff 0%, #0ea5e9 100%)',
  buttonHoverGradient: 'linear-gradient(135deg, #0ea5e9 0%, #00a2ff 100%)',
  accentGradient: 'linear-gradient(135deg, #00a2ff 0%, #0ea5e9 50%, #3b82f6 100%)',

  // Text colors
  primary: '#1e293b',
  secondary: '#475569',
  muted: '#64748b',
  accent: '#00a2ff',

  // Background colors
  background: 'rgba(255, 255, 255, 0.3)',
  surface: '#ffffff',
}

// Dark Professional Theme
export const DARK_COLORS = {
  // Gradients - Subtle and professional
  cardGradient: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)',
  headerGradient: 'linear-gradient(135deg, #ffffff 0%, #94a3b8 100%)', // Muted white/grey for text
  buttonGradient: 'linear-gradient(135deg, #0f172a 0%, #334155 100%)', // Dark buttons
  buttonHoverGradient: 'linear-gradient(135deg, #334155 0%, #475569 100%)',
  accentGradient: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)', // Professional blue accent

  // Text colors
  primary: '#f8fafc',
  secondary: '#cbd5e1',
  muted: '#94a3b8',
  accent: '#60a5fa',

  // Background colors
  background: 'transparent', // As requested
  surface: '#0f172a',
}

// Default to light mode
export const COLORS = LIGHT_COLORS

export const SHADOWS = {
  card: '0 4px 20px rgba(0, 0, 0, 0.08)',
  cardHover: '0 12px 40px rgba(0, 162, 255, 0.15)',
  button: '0 4px 12px rgba(0, 162, 255, 0.3)',
  buttonHover: '0 6px 20px rgba(0, 162, 255, 0.4)',
  surface: '0 8px 32px rgba(0, 0, 0, 0.1)',
  subtle: '0 2px 8px rgba(0, 0, 0, 0.08)',
}

export const TRANSITIONS = {
  smooth: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
  fast: 'all 0.2s ease-out',
  button: 'all 0.2s ease-out',
  hover: 'transform 0.3s ease-out',
}

export const BORDER_RADIUS = {
  small: '8px',
  medium: '12px',
  large: '16px',
  xl: '20px',
}

export const SPACING = {
  xs: 1,
  sm: 2,
  md: 3,
  lg: 4,
  xl: 6,
}