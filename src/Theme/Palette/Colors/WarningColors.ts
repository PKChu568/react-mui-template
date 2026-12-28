import { BaseColors } from './BaseColors';

/**
 * Warning Color Definitions
 * Orange/amber colors for warning states
 */

export const WarningColors = {
  50: '#FFF8E1',   // Very light orange
  100: '#FFECB3',  // Light orange
  200: '#FFE082',  // Medium light orange
  300: '#FFD54F',  // Medium orange
  400: '#FFCA28',  // Medium dark orange
  500: BaseColors.warningOrange,  // #FF9800 - Main warning color
  600: '#FB8C00',  // Darker orange
  700: '#F57C00',  // Very dark orange
  800: '#EF6C00',  // Darker orange
  900: '#E65100',  // Darkest orange

  // Contrast colors
  contrastText: BaseColors.darkCharcoal,

  // Variations for different states
  light: '#FFB74D',   // Lighter warning
  main: BaseColors.warningOrange,  // #FF9800
  dark: '#F57C00',    // Darker warning

  // Toast notification backgrounds
  toastBg: '#FFF9ED',     // Light mode toast background
  toastIconBg: '#FFFFFF', // Light mode icon background
  toastBgDark: '#2D2516', // Dark mode toast background
  toastIconBgDark: '#3D3020', // Dark mode icon background
} as const;

export type WarningColorKeys = keyof typeof WarningColors;