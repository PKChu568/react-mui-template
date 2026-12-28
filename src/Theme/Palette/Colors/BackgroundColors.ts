import { BaseColors } from './BaseColors';

/**
 * Background Color Definitions
 * Background colors for different surfaces and themes
 */

export const BackgroundColors = {
  // Light theme backgrounds
  light: {
    default: BaseColors.backgroundLight, // #F8FAFB - Main background
    paper: BaseColors.cardPaper,         // #FFFFFF - Paper/card background
    surface: BaseColors.white,           // #FEFEFE - Surface background
    hover: BaseColors.actionHover,       // #F2F3F7 - Hover state
    selected: 'rgba(9, 89, 126, 0.08)', // Selected state using primary color
    disabled: '#F5F5F5',                // Disabled background
    subtle: '#F8F9FB',                  // subtle bg
    chip: '#f4f5f7',                    // chip / tag background
    codeBlock: '#f8fafc',               // code argument block bg
    codeBorder: '#e2e8f0',              // code argument block border
  },

  // Dark theme backgrounds
  dark: {
    default: '#0F1117',                       // Main app background
    paper: '#1A1D27',                         // Paper/card background
    surface: '#21263A',                       // Surface background
    hover: 'rgba(255, 255, 255, 0.05)',       // Hover state
    selected: 'rgba(123, 97, 255, 0.14)',     // Selected state using primary color
    disabled: 'rgba(255, 255, 255, 0.06)',    // Disabled background
    subtle: '#161925',                        // subtle bg
    chip: 'rgba(255, 255, 255, 0.07)',        // chip / tag background
    codeBlock: '#1e2235',                     // code argument block bg
    codeBorder: 'rgba(255, 255, 255, 0.10)', // code argument block border
  },
} as const;

export type BackgroundColorKeys = keyof typeof BackgroundColors;
