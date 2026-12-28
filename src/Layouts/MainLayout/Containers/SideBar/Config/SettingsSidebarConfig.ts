import { MAIN_ROUTES } from '@/Constants/MainRoutes';
import PaletteIcon from '@mui/icons-material/Palette';
import PersonIcon from '@mui/icons-material/Person';
import { PERMISSIONS } from '@/Constants/Permissions';

import type { SidebarItem } from './SidebarConfig';

// This file centralizes the sidebar structure so the sidebar can be generated from data.
export const SIDEBAR_CONFIG: SidebarItem[] = [
    {
        id: 'account',
        title: 'Account',
        icon: PersonIcon,
        href: `${MAIN_ROUTES.SETTINGS}/${MAIN_ROUTES.ACCOUNT}`,
    },
    {
        id: 'appearance',
        title: 'Appearance',
        icon: PaletteIcon,
        href: `${MAIN_ROUTES.SETTINGS}/${MAIN_ROUTES.APPEARANCE}`,
        permissions: [PERMISSIONS.SETTINGS_READ],
    },
];

export default SIDEBAR_CONFIG;
