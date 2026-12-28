import { BaseColors } from './BaseColors';

/**
 * Primary Color Definitions
 * Purple shades for the primary color
 */

export const PrimaryColors = {
  50: '#F3F0FF',   // Very light purple (calculated)
  100: '#E0D9FF',  // Light purple
  200: BaseColors.purpleLight, // #EDEDFE
  300: '#8F7BFD',  // Medium purple
  400: '#7B61FF',  // Medium dark purple
  500: BaseColors.purpleMain,     // #7B61FF - Main primary
  600: BaseColors.purpleDark,     // #6F42C2 - Darker primary
  700: '#5A36A0',  // Very dark purple
  800: '#462A7E',  // Darker purple
  900: '#321E5C',   // Darkest

  // Contrast colors
  contrastText: BaseColors.white,

  // Variations for different states
  light: BaseColors.purpleLight,  // #EDEDFE
  main: BaseColors.purpleMain,    // #7B61FF
  dark: BaseColors.purpleDark,    // #6F42C2
} as const;

export type PrimaryColorKeys = keyof typeof PrimaryColors;