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
 * Light Theme Palette Configuration
 * Complete Material-UI palette for light theme
 */

export const LightMuiPalette: PaletteOptions = {
  mode: 'light',

  // Primary colors
  primary: {
    light: PrimaryColors.light,
    main: PrimaryColors.main,
    dark: PrimaryColors.dark,
    contrastText: PrimaryColors.contrastText,
  },

  // Secondary colors
  secondary: {
    light: SecondaryColors.light,       // #C18A8E
    main: SecondaryColors.main,         // #9F6265
    dark: SecondaryColors.dark,         // #392526
    contrastText: SecondaryColors.contrastText, // #FEFEFE
  },

  // Error colors
  error: {
    light: ErrorColors.light,           // #FF6B7A
    main: ErrorColors.main,             // #E22E40
    dark: ErrorColors.dark,             // #B71C1C
    contrastText: ErrorColors.contrastText, // #FEFEFE
    toastBg: ErrorColors.toastBg,       // #FFEDED
    toastIconBg: ErrorColors.toastIconBg, // #FFFFFF
  },

  // Warning colors
  warning: {
    light: WarningColors.light,         // #FFB74D
    main: WarningColors.main,           // #FF9800
    dark: WarningColors.dark,           // #F57C00
    contrastText: WarningColors.contrastText, // #443D3C
    toastBg: WarningColors.toastBg,     // #FFF9ED
    toastIconBg: WarningColors.toastIconBg, // #FFFFFF
  },

  // Info colors
  info: {
    light: InfoColors.light,            // #64B5F6
    main: InfoColors.main,              // #2196F3
    dark: InfoColors.dark,              // #1976D2
    contrastText: InfoColors.contrastText, // #FEFEFE
    toastBg: InfoColors.toastBg,        // #E3F2FD
    toastIconBg: InfoColors.toastIconBg, // #FFFFFF
  },

  // Success colors
  success: {
    light: SuccessColors.light,
    main: SuccessColors.main,
    dark: SuccessColors.dark,
    contrastText: SuccessColors.contrastText,
    toastBg: SuccessColors.toastBg,     // #EBF9F3
    toastIconBg: SuccessColors.toastIconBg, // #FFFFFF
  },

  // Text colors
  text: {
    primary: TextColors.light.primary,
    secondary: TextColors.light.secondary,
    disabled: TextColors.light.disabled,
    heading: TextColors.light.heading,
  },

  // Background colors
  background: {
    default: BackgroundColors.light.default,
    paper: BackgroundColors.light.paper,
    subtle: BackgroundColors.light.subtle,
    chip: BackgroundColors.light.chip,
    codeBlock: BackgroundColors.light.codeBlock,
    codeBorder: BackgroundColors.light.codeBorder,
  },

  // Divider color
  divider: 'rgba(0, 0, 0, 0.12)',

  // Action colors
  action: {
    active: 'rgba(0, 0, 0, 0.54)',
    hover: BackgroundColors.light.hover,     // #F2F3F7
    selected: BackgroundColors.light.selected, // rgba(9, 89, 126, 0.08)
    disabled: TextColors.light.disabled,     // #BDBDBD
    disabledBackground: BackgroundColors.light.disabled, // #F5F5F5
  },

  // Common colors
  common: {
    black: BaseColors.darkCharcoal,       // #443D3C
    white: BaseColors.white,              // #FEFEFE
  },

  // Grey scale
  grey: {
    50: '#FAFAFA',
    100: BackgroundColors.light.surface,   // #F5F5F5
    200: '#EEEEEE',
    300: '#E0E0E0',
    400: '#BDBDBD',
    500: '#9E9E9E',
    600: BaseColors.mediumGray,           // #787877
    700: '#616161',
    800: BaseColors.darkGray,             // #4A4A4A
    900: BaseColors.darkCharcoal,         // #443D3C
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
      hover: PrimaryColors.dark,
      selected: PrimaryColors.dark,
      contrastText: PrimaryColors.contrastText,
    },
    secondary: {
      normal: SecondaryColors.main,
      hover: SecondaryColors.dark,
      selected: SecondaryColors.dark,
      contrastText: SecondaryColors.contrastText,
    }
  },

  // Service/Entity specific colors
  services: ServiceColors,
};

export default LightMuiPalette;
