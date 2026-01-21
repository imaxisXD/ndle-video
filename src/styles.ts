// NDLE App Design System - Tactical Dot Matrix / Terminal Style
// Dark backgrounds, LED matrix, terminal aesthetics

export const colors = {
  // Dark backgrounds (terminal style)
  background: "#0a0a0a",
  backgroundLight: "#141414",
  card: "#1a1a1a",
  cardBorder: "#2a2a2a",

  // Text
  foreground: "#f0f0f0",
  muted: "#666666",
  dimmed: "#404040",

  // Brand accent (yellow/gold - LED color)
  accent: "#e6b800",
  accentLight: "#fad669",
  accentDim: "#8a7000",

  // Status colors
  success: "#22c55e",
  successDim: "#166534",
  warning: "#f59e0b",
  destructive: "#ef4444",

  // Dot matrix display
  dotMatrixBg: "#0d0d0d",
  dotMatrixLed: "#e6b800",
  dotMatrixLedGreen: "#22c55e",
  dotMatrixLedOff: "#1a1a1a",

  // Terminal colors
  terminal: "#00ff00",
  terminalDim: "#004400",

  // Chart accent
  chart1: "#e6b800",
  chart2: "#22c55e",
  chart3: "#0891b2",
};

export const fonts = {
  mono: "ui-monospace, SF Mono, Consolas, monospace",
  display: "system-ui, -apple-system, sans-serif",
};

export const spacing = {
  xs: 8,
  sm: 16,
  md: 24,
  lg: 32,
  xl: 48,
  xxl: 80,
};

export const borderRadius = {
  sm: 4,
  md: 8,
  lg: 12,
  xl: 16,
  full: 9999,
};

export const easing = {
  bouncy: { damping: 8, stiffness: 100, mass: 0.5 },
  snappy: { damping: 15, stiffness: 200 },
  smooth: { damping: 20, stiffness: 100 },
  elastic: { damping: 5, stiffness: 80, mass: 0.8 },
};
