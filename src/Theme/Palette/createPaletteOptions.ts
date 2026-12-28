import { alpha, type PaletteMode, type PaletteOptions } from '@mui/material/styles';
import { BaseColors, type ColorRoles } from './Colors/BaseColors';

/** Builds the MUI palette for one mode from the role-named base colours. */
export const createPaletteOptions = (mode: PaletteMode, colors: ColorRoles): PaletteOptions => {
  const status = (name: 'error' | 'warning' | 'info' | 'success') => ({
    light: colors[`${name}Tint`],
    main: colors[`${name}Main`],
    dark: colors[`${name}Hover`],
    contrastText: colors[`${name}Contrast`],
    toastBg: colors[`${name}Toast`],
    toastIconBg: colors.toastIconBackground,
  });

  return {
    mode,

    // `light` is a background tint that `main` and body text stay readable on
    primary: {
      light: colors.primaryTint,
      main: colors.primaryMain,
      dark: colors.primaryHover,
      contrastText: colors.primaryContrast,
    },
    secondary: {
      light: colors.secondaryTint,
      main: colors.secondaryMain,
      dark: colors.secondaryHover,
      contrastText: colors.secondaryContrast,
    },
    error: status('error'),
    warning: status('warning'),
    info: status('info'),
    success: status('success'),

    text: {
      primary: colors.textPrimary,
      secondary: colors.textSecondary,
      disabled: colors.textDisabled,
      heading: colors.textPrimary,
    },
    background: {
      default: colors.backgroundDefault,
      paper: colors.backgroundPaper,
    },
    divider: colors.divider,
    action: {
      active: colors.textSecondary,
      hover: colors.hover,
      selected: alpha(colors.primaryMain, 0.12),
      disabled: colors.textDisabled,
      disabledBackground: colors.backgroundDisabled,
    },
    common: {
      black: BaseColors.black,
      white: BaseColors.white,
    },
    grey: {
      50: colors.grey50,
      100: colors.grey100,
      200: colors.grey200,
      300: colors.grey300,
      400: colors.grey400,
      500: colors.grey500,
      600: colors.grey600,
      700: colors.grey700,
      800: colors.grey800,
      900: colors.grey900,
    },

    buttons: {
      contrasted: {
        normal: colors.contrasted,
        hover: colors.contrastedHover,
        contrastText: colors.contrastedText,
      },
    },
    services: {
      light: {
        projects: colors.serviceProjects,
        settings: colors.serviceSettings,
      },
      searchResult: {
        project: colors.avatarProject,
        task: colors.avatarTask,
        default: colors.avatarDefault,
      },
    },
  };
};
