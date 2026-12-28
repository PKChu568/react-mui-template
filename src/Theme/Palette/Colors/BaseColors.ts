/**
 * Base colours, named by role. Change the values here to re-colour the whole app.
 * Both modes have the same keys. Text colours keep at least 4.5:1 contrast on
 * the surfaces they are used on.
 */

const light = {
  primaryMain: '#0F766E',
  primaryHover: '#115E59',
  primaryTint: '#CCFBF1',
  primaryContrast: '#FFFFFF',

  secondaryMain: '#475569',
  secondaryHover: '#334155',
  secondaryTint: '#E2E8F0',
  secondaryContrast: '#FFFFFF',

  errorMain: '#B91C1C',
  errorHover: '#991B1B',
  errorTint: '#EF4444',
  errorContrast: '#FFFFFF',
  errorToast: '#FEF2F2',

  warningMain: '#92400E',
  warningHover: '#78350F',
  warningTint: '#F59E0B',
  warningContrast: '#FFFFFF',
  warningToast: '#FFFBEB',

  infoMain: '#1D4ED8',
  infoHover: '#1E40AF',
  infoTint: '#3B82F6',
  infoContrast: '#FFFFFF',
  infoToast: '#EFF6FF',

  successMain: '#166534',
  successHover: '#14532D',
  successTint: '#22C55E',
  successContrast: '#FFFFFF',
  successToast: '#F0FDF4',

  toastIconBackground: '#FFFFFF',

  textPrimary: '#0F172A',
  textSecondary: '#475569',
  textDisabled: '#94A3B8',

  backgroundDefault: '#F8FAFC',
  backgroundPaper: '#FFFFFF',
  backgroundDisabled: '#F1F5F9',
  hover: '#F1F5F9',
  divider: '#E2E8F0',

  contrasted: '#0F172A',
  contrastedHover: '#334155',
  contrastedText: '#FFFFFF',

  serviceProjects: '#F0FDFA',
  serviceSettings: '#F1F5F9',
  avatarProject: '#CCFBF1',
  avatarTask: '#E0F2FE',
  avatarDefault: '#F1F5F9',

  grey50: '#F8FAFC',
  grey100: '#F1F5F9',
  grey200: '#E2E8F0',
  grey300: '#CBD5E1',
  grey400: '#94A3B8',
  grey500: '#64748B',
  grey600: '#475569',
  grey700: '#334155',
  grey800: '#1E293B',
  grey900: '#0F172A',
};

export type ColorRoles = Record<keyof typeof light, string>;

const dark: ColorRoles = {
  primaryMain: '#2DD4BF',
  primaryHover: '#14B8A6',
  primaryTint: '#134E4A',
  primaryContrast: '#042F2E',

  secondaryMain: '#94A3B8',
  secondaryHover: '#CBD5E1',
  secondaryTint: '#334155',
  secondaryContrast: '#0F172A',

  errorMain: '#FA8282',
  errorHover: '#EF4444',
  errorTint: '#FCA5A5',
  errorContrast: '#0F172A',
  errorToast: '#3A1D24',

  warningMain: '#FBBF24',
  warningHover: '#F59E0B',
  warningTint: '#FCD34D',
  warningContrast: '#0F172A',
  warningToast: '#33290F',

  infoMain: '#60A5FA',
  infoHover: '#3B82F6',
  infoTint: '#93C5FD',
  infoContrast: '#0F172A',
  infoToast: '#172A46',

  successMain: '#4ADE80',
  successHover: '#22C55E',
  successTint: '#86EFAC',
  successContrast: '#0F172A',
  successToast: '#12301F',

  toastIconBackground: '#0F172A',

  textPrimary: '#F1F5F9',
  textSecondary: '#A8B6CA',
  textDisabled: '#64748B',

  backgroundDefault: '#0F172A',
  backgroundPaper: '#1E293B',
  backgroundDisabled: '#273449',
  hover: '#273449',
  divider: '#334155',

  contrasted: '#E2E8F0',
  contrastedHover: '#CBD5E1',
  contrastedText: '#0F172A',

  serviceProjects: '#16313A',
  serviceSettings: '#243248',
  avatarProject: '#134E4A',
  avatarTask: '#1E3A5F',
  avatarDefault: '#334155',

  grey50: '#172033',
  grey100: '#273449',
  grey200: '#334155',
  grey300: '#475569',
  grey400: '#64748B',
  grey500: '#94A3B8',
  grey600: '#A8B6CA',
  grey700: '#CBD5E1',
  grey800: '#E2E8F0',
  grey900: '#F1F5F9',
};

export const BaseColors = {
  black: '#020617',
  white: '#FFFFFF',
  light,
  dark,
} as const;
