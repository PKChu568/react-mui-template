/**
 * Base Color Palette
 * Core colors used to build the palettes
 */

export const BaseColors = {
  // Blues
  deepNavy: '#1C2A3A',

  // Secondary Colors
  darkNavy: '#082D47',
  darkBrown: '#392526',
  dustyRose: '#9F6265',
  darkCharcoal: '#443D3C',

  // Primary Colors (Purple)
  purpleMain: '#7B61FF',
  purpleLight: '#EDEDFE',
  purpleDark: '#6F42C2',

  // Neutral Colors
  white: '#FEFEFE',
  cardPaper: '#FFFFFF',     // Pure white for cards
  backgroundLight: '#F8FAFB', // Main app background
  mediumGray: '#787877',
  textGrey: '#6B7280',      // Secondary text

  darkGray: '#4A4A4A',
  textDark: '#373838',      // Primary text
  actionHover: '#F2F3F7',   // Hover color

  // Accent Colors
  errorRed: '#FF6161',
  successGreen: '#3ACF8C',  // Success
  warningOrange: '#FF9800',
  infoBlue: '#2196F3',
} as const;

export type BaseColorKeys = keyof typeof BaseColors;
