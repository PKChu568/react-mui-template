import type { PaletteOptions } from '@mui/material/styles';
import { PrimaryColors } from './Colors/PrimaryColors';
import { SecondaryColors } from './Colors/SecondaryColors';
import { ErrorColors } from './Colors/ErrorColors';
import { SuccessColors } from './Colors/SuccessColors';
import { WarningColors } from './Colors/WarningColors';
import { InfoColors } from './Colors/InfoColors';
import { TextColors } from './Colors/TextColors';
import { BackgroundColors } from './Colors/BackgroundColors';
import { BaseColors } from './Colors/BaseColors';
import { ButtonColors } from './Colors/ButtonColors';
import { ServiceColors } from './Colors/ServiceColors';

/**
 * Dark Theme Palette Configuration
 * Complete Material-UI palette for dark theme, mirroring the light palette structure.
 */

export const DarkMuiPalette: PaletteOptions = {
  mode: 'dark',

  // Primary colors — same purple as the light theme, works well on dark backgrounds
  primary: {
    light: '#9D85FF',
    main: PrimaryColors.main,    // #7B61FF
    dark: PrimaryColors.dark,    // #6F42C2
    contrastText: PrimaryColors.contrastText,
  },

  // Secondary colors
  secondary: {
    light: SecondaryColors.light,
    main: SecondaryColors.main,
    dark: SecondaryColors.dark,
    contrastText: SecondaryColors.contrastText,
  },

  // Error colors
  error: {
    light: ErrorColors.light,
    main: ErrorColors.main,
    dark: ErrorColors.dark,
    contrastText: ErrorColors.contrastText,
    toastBg: ErrorColors.toastBgDark,       // #2D1B1E
    toastIconBg: ErrorColors.toastIconBgDark, // #3D2226
  },

  // Warning colors
  warning: {
    light: WarningColors.light,
    main: WarningColors.main,
    dark: WarningColors.dark,
    contrastText: WarningColors.contrastText,
    toastBg: WarningColors.toastBgDark,     // #2D2516
    toastIconBg: WarningColors.toastIconBgDark, // #3D3020
  },

  // Info colors
  info: {
    light: InfoColors.light,
    main: InfoColors.main,
    dark: InfoColors.dark,
    contrastText: InfoColors.contrastText,
    toastBg: InfoColors.toastBgDark,        // #1A2A42
    toastIconBg: InfoColors.toastIconBgDark, // #22344D
  },

  // Success colors
  success: {
    light: SuccessColors.light,
    main: SuccessColors.main,
    dark: SuccessColors.dark,
    contrastText: SuccessColors.contrastText,
    toastBg: SuccessColors.toastBgDark,     // #1B2D24
    toastIconBg: SuccessColors.toastIconBgDark, // #223D2E
  },

  // Text colors — inverted for dark backgrounds
  text: {
    primary: TextColors.dark.primary,    // #F3F4F6
    secondary: TextColors.dark.secondary, // #9CA3AF
    disabled: TextColors.dark.disabled,  // #4B5563
    heading: TextColors.dark.heading,    // #F9FAFB
  },

  // Background colors — deep dark surfaces
  background: {
    default: BackgroundColors.dark.default,     // #0F1117
    paper: BackgroundColors.dark.paper,         // #1A1D27
    subtle: BackgroundColors.dark.subtle,       // #161925
    chip: BackgroundColors.dark.chip,           // rgba(255,255,255,0.07)
    codeBlock: BackgroundColors.dark.codeBlock, // #1e2235
    codeBorder: BackgroundColors.dark.codeBorder, // rgba(255,255,255,0.10)
  },

  // Divider — subtle white line on dark
  divider: 'rgba(255, 255, 255, 0.10)',

  // Action colors
  action: {
    active: 'rgba(255, 255, 255, 0.70)',
    hover: BackgroundColors.dark.hover,          // rgba(255,255,255,0.05)
    selected: BackgroundColors.dark.selected,    // rgba(123,97,255,0.14)
    disabled: TextColors.dark.disabled,          // #4B5563
    disabledBackground: BackgroundColors.dark.disabled, // rgba(255,255,255,0.06)
  },

  // Common colors
  common: {
    black: BaseColors.darkCharcoal,
    white: BaseColors.white,
  },

  // Grey scale — shifted toward dark end
  grey: {
    50: '#1C2030',
    100: '#21263A',
    200: '#2A3048',
    300: '#374051',
    400: '#4B5563',
    500: '#6B7280',
    600: '#9CA3AF',
    700: '#D1D5DB',
    800: '#E5E7EB',
    900: '#F3F4F6',
  },

  // Button colors
  buttons: {
    contrasted: {
      normal: ButtonColors.contrasted.main,
      hover: ButtonColors.contrasted.hover,
      selected: ButtonColors.contrasted.active,
      contrastText: ButtonColors.contrasted.text,
    },
    main: {
      normal: PrimaryColors.main,
      hover: '#9D85FF',
      selected: '#9D85FF',
      contrastText: PrimaryColors.contrastText,
    },
    secondary: {
      normal: SecondaryColors.main,
      hover: SecondaryColors.light,
      selected: SecondaryColors.light,
      contrastText: SecondaryColors.contrastText,
    },
  },

  // Service/Entity colors — adapted for dark surfaces
  services: {
    light: {
      projects: 'rgba(123, 97, 255, 0.15)',
      settings: 'rgba(33, 150, 243, 0.15)',
    },
    searchResult: ServiceColors.searchResult,
  },
};

export default DarkMuiPalette;
