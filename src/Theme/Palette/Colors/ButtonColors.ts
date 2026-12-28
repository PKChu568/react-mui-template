import { BaseColors } from './BaseColors';

/**
 * Button Color Definitions
 * Button-specific colors for different states and variants
 */

export const ButtonColors = {
  // Contrasted button colors
  contrasted: {
    main: BaseColors.deepNavy,
    hover: BaseColors.darkNavy,
    active: BaseColors.deepNavy,
    disabled: '#E0E0E0',
    text: BaseColors.white,
  },
} as const;

export type ButtonColorKeys = keyof typeof ButtonColors;