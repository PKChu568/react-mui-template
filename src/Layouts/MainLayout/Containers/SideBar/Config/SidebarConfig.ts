import type { CSSProperties, ElementType } from 'react';
import { MAIN_ROUTES } from '../../../../../Constants/MainRoutes';
import { PiSquaresFour } from "react-icons/pi";
import { GoStack } from "react-icons/go";
import { LuBox, LuSettings } from "react-icons/lu";
import { PERMISSIONS } from '../../../../../Constants/Permissions';

export type SidebarItem = {
  id: string;
  title: string;
  icon?: ElementType<{ style?: CSSProperties }>;
  iconStyle?: CSSProperties;
  href: string;
  defaultExpanded?: boolean;
  nested?: SidebarItem[];
  permissions?: string[];
  requireAll?: boolean;
};

// This file centralizes the sidebar structure so the sidebar can be generated from data.
export const SIDEBAR_CONFIG: SidebarItem[] = [
  {
    id: 'overview',
    title: 'Overview',
    icon: PiSquaresFour,
    iconStyle: { width: 22, height: 22, strokeWidth: 1.4 },
    href: MAIN_ROUTES.OVERVIEW,
    permissions: [PERMISSIONS.OVERVIEW_READ],
  },
  {
    id: 'services',
    title: 'Services',
    icon: GoStack,
    iconStyle: { width: 22, height: 22, strokeWidth: .3 },
    href: `${MAIN_ROUTES.SERVICES}`,
    nested: [
      {
        id: 'projects',
        title: 'Projects',
        icon: LuBox,
        iconStyle: { width: 22, height: 22 },
        href: `${MAIN_ROUTES.SERVICES}${MAIN_ROUTES.PROJECTS}`,
        permissions: [PERMISSIONS.PROJECTS_READ],
      },
    ],
  },
  {
    id: 'settings',
    title: 'Settings',
    icon: LuSettings,
    iconStyle: { width: 22, height: 22 },
    href: MAIN_ROUTES.SETTINGS,
    permissions: [PERMISSIONS.SETTINGS_READ],
  },
];

export default SIDEBAR_CONFIG;
