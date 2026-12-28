import { BaseColors } from './BaseColors';

/**
 * Error Color Definitions
 * Red colors for error states
 */

export const ErrorColors = {
  50: '#FFEBEE',   // Very light red
  100: '#FFCDD2',  // Light red
  200: '#EF9A9A',  // Medium light red
  300: '#E57373',  // Medium red
  400: '#EF5350',  // Medium dark red
  500: BaseColors.errorRed,       // #E22E40 - Main error color
  600: '#D32F2F',  // Darker red
  700: '#C62828',  // Very dark red
  800: '#B71C1C',  // Darker red
  900: '#8B0000',  // Darkest red

  // Contrast colors
  contrastText: BaseColors.white,

  // Variations for different states
  light: '#FF6B7A',   // Lighter error
  main: BaseColors.errorRed,      // #E22E40
  dark: '#CF3A3A',    // Darker error

  // Toast notification backgrounds
  toastBg: '#FFEDED',     // Light mode toast background
  toastIconBg: '#FFFFFF', // Light mode icon background
  toastBgDark: '#2D1B1E', // Dark mode toast background
  toastIconBgDark: '#3D2226', // Dark mode icon background
} as const;

export type ErrorColorKeys = keyof typeof ErrorColors;