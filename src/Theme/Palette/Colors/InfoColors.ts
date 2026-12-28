import { BaseColors } from './BaseColors';

/**
 * Info Color Definitions
 * Blue colors for informational states
 */

export const InfoColors = {
  50: '#E3F2FD',   // Very light blue
  100: '#BBDEFB',  // Light blue
  200: '#90CAF9',  // Medium light blue
  300: '#64B5F6',  // Medium blue
  400: '#42A5F5',  // Medium dark blue
  500: BaseColors.infoBlue,       // #2196F3 - Main info color
  600: '#1E88E5',  // Darker blue
  700: '#1976D2',  // Very dark blue
  800: '#1565C0',  // Darker blue
  900: '#0D47A1',  // Darkest blue

  // Contrast colors
  contrastText: BaseColors.white,

  // Variations for different states
  light: '#64B5F6',   // Lighter info
  main: BaseColors.infoBlue,      // #2196F3
  dark: '#1976D2',    // Darker info

  // Toast notification backgrounds
  toastBg: '#E3F2FD',     // Light mode toast background
  toastIconBg: '#FFFFFF', // Light mode icon background
  toastBgDark: '#1A2A42', // Dark mode toast background
  toastIconBgDark: '#22344D', // Dark mode icon background
} as const;

export type InfoColorKeys = keyof typeof InfoColors;