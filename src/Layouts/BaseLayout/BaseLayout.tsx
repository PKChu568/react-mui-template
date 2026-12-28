import { Box, useMediaQuery, useTheme } from "@mui/material";
import Header from "../MainLayout/Containers/Header/Header";
import React from "react";
import { Outlet } from "react-router-dom";
import DashboardSidebar from "../MainLayout/Containers/SideBar/SideBar";
import { useAppDispatch, useAppSelector } from "../../Store/hooks";
import { selectIsSidebarExpanded, setSidebarExpanded } from "../../Store/slices/layoutSlice";

interface BaseLayoutProps {
  children?: React.ReactNode;
}

export const BaseLayout: React.FC<BaseLayoutProps> = () => {
  const theme = useTheme();

  const dispatch = useAppDispatch();
  const isDesktopNavigationExpanded = useAppSelector(selectIsSidebarExpanded);
  const [isMobileNavigationExpanded, setIsMobileNavigationExpanded] =
    React.useState(false);

  const isOverMdViewport = useMediaQuery(theme.breakpoints.up('md'));

  const isNavigationExpanded = isOverMdViewport
    ? isDesktopNavigationExpanded
    : isMobileNavigationExpanded;

  const setIsNavigationExpanded = React.useCallback(
    (newExpanded: boolean) => {
      if (isOverMdViewport) {
        dispatch(setSidebarExpanded(newExpanded));
      } else {
        setIsMobileNavigationExpanded(newExpanded);
      }
    },
    [
      isOverMdViewport,
      dispatch,
      setIsMobileNavigationExpanded,
    ],
  );



  const layoutRef = React.useRef<HTMLDivElement>(null);
  return (
    <Box
      ref={layoutRef}
      sx={{
        position: 'relative',
        display: 'flex',
        overflow: 'hidden',
        height: '100%',
        width: '100%',
      }}
    >
      <DashboardSidebar
        expanded={isNavigationExpanded}
        setExpanded={setIsNavigationExpanded}
        container={layoutRef?.current ?? undefined}
      />
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          flex: 1,
          minWidth: 0,
        }}
      >
        <Header
          sidebarExpanded={isNavigationExpanded}
          onMenuClick={() => setIsNavigationExpanded(!isNavigationExpanded)}
        />
        <Box
          component="main"
          sx={{
            display: 'flex',
            flexDirection: 'column',
            flex: 1,
            overflow: 'auto',
            bgcolor: 'background.default',
          }}
        >
          <Box
            sx={{
              height: '100%',
              width: '100%',
              zIndex: 0,
              p: { xs: 2, md: 3 },
              position: 'relative'
            }}
          >
            <Outlet />
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
