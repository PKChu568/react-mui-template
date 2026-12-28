import { BaseColors } from './BaseColors';

/**
 * Text Color Definitions
 * Neutral text colors for both themes
 */

export const TextColors = {

  // Light theme text colors
  light: {
    primary: BaseColors.textDark,        // #373838
    secondary: BaseColors.textGrey,      // #6B7280
    heading: '#1F2937',
    disabled: '#BDBDBD',
    hint: '#9E9E9E',
  },

  // Dark theme text colors
  dark: {
    primary: '#F3F4F6',
    secondary: '#9CA3AF',
    heading: '#F9FAFB',
    disabled: '#4B5563',
    hint: '#6B7280',
  },
} as const;

export type TextColorKeys = keyof typeof TextColors;