import { useMemo } from 'react';
import { LuBox, LuSettings } from "react-icons/lu";
import { useTheme } from '@mui/material/styles';
import { MAIN_ROUTES } from '@/Constants/MainRoutes';

export interface IOverviewService {
  id: string;
  title: string;
  subtitle: string;
  icon: React.ReactNode;
  bgColor: string;
  path: string;
}

export const useOverviewServices = (): { services: IOverviewService[] } => {
  const theme = useTheme();

  const services: IOverviewService[] = useMemo(() => [
    {
      id: 'projects',
      title: 'Projects',
      subtitle: 'Organise work into projects and tasks',
      icon: <LuBox style={{ width: 32, height: 32 }} />,
      bgColor: theme.palette.services.light.projects,
      path: `${MAIN_ROUTES.SERVICES}${MAIN_ROUTES.PROJECTS}`,
    },
    {
      id: 'settings',
      title: 'Settings',
      subtitle: 'Change how the app looks',
      icon: <LuSettings style={{ width: 32, height: 32 }} />,
      bgColor: theme.palette.services.light.settings,
      path: MAIN_ROUTES.SETTINGS,
    },
  ], [theme.palette.services.light]);

  return { services };
};
