import { BaseColors } from './BaseColors';

/**
 * Secondary Color Definitions
 * Brown and rose shades for the secondary color
 */

export const SecondaryColors = {
  50: '#FDF6F6',   // Very light rose
  100: '#F5E6E6',  // Light rose
  200: '#E8C4C7',  // Medium light rose
  300: '#DBA2A8',  // Medium rose
  400: '#CE8089',  // Medium dark rose
  500: BaseColors.dustyRose,      // #9F6265 - Main secondary
  600: '#8A5459',  // Darker rose
  700: '#75464D',  // Very dark rose
  800: '#603841',  // Darker brown-rose
  900: BaseColors.darkBrown,      // #392526 - Darkest

  // Contrast colors
  contrastText: BaseColors.white,

  // Variations for different states
  light: '#C18A8E',   // Lighter dusty rose
  main: BaseColors.dustyRose,     // #9F6265
  dark: BaseColors.darkBrown,     // #392526
} as const;

export type SecondaryColorKeys = keyof typeof SecondaryColors;