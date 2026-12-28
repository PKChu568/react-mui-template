import { BaseColors } from './BaseColors';

/**
 * Success Color Definitions
 * Complementary green colors for success states
 */

export const SuccessColors = {
  50: '#E8F8F1',   // Very light mint
  100: '#C5ECD9',  // Light mint
  200: '#A0DFBF',  // Medium light mint
  300: '#7BD2A4',  // Medium mint
  400: '#5EC990',  // Medium dark mint
  500: BaseColors.successGreen,   // #3ACF8C - Main success color
  600: '#34C283',  // Darker mint
  700: '#2CB178',  // Very dark mint
  800: '#25A06D',  // Darker mint
  900: '#18825A',  // Darkest mint

  // Contrast colors
  contrastText: BaseColors.white,

  // Variations for different states
  light: '#7BD2A4',   // Lighter success
  main: BaseColors.successGreen,  // #3ACF8C
  dark: '#25A06D',    // Darker success

  // Toast notification backgrounds
  toastBg: '#EBF9F3',     // Light mode toast background
  toastIconBg: '#FFFFFF', // Light mode icon background
  toastBgDark: '#1B2D24', // Dark mode toast background
  toastIconBgDark: '#223D2E', // Dark mode icon background
} as const;

export type SuccessColorKeys = keyof typeof SuccessColors;