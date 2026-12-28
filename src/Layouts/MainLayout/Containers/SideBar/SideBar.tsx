import * as React from 'react';
import { useTheme, type Theme } from '@mui/material/styles';
import useMediaQuery from '@mui/material/useMediaQuery';
import Box from '@mui/material/Box';
import Drawer from '@mui/material/Drawer';
import List from '@mui/material/List';
import Toolbar from '@mui/material/Toolbar';
import ButtonBase from '@mui/material/ButtonBase';
import { IoChevronBackOutline, IoChevronForwardOutline } from 'react-icons/io5';
import { matchPath, useLocation, Link } from 'react-router-dom';
import {
  getDrawerSxTransitionMixin,
  getDrawerWidthTransitionMixin,
} from '../../../../Common/Mixins/Mixins';
import { DRAWER_WIDTH, MINI_DRAWER_WIDTH } from '../../../../Constants/constants';
import DashboardSidebarContext from './context/DashboardSidebarContext';
import DashboardSidebarPageItem from './Components/SidebarPageItem';
import UserBox from './Components/UserSettings/UserBox';
import SupportCard from './Components/SupportCard';
import SIDEBAR_CONFIG from './Config/SidebarConfig';
import type { SidebarItem } from './Config/SidebarConfig';
import SETTINGS_SIDEBAR_CONFIG from './Config/SettingsSidebarConfig';
import { MAIN_ROUTES } from '../../../../Constants/MainRoutes';
import { usePermissions } from '@/Common/Components/Permify';

function buildPattern(href: string) {
  return href.endsWith('/') ? `${href}*` : `${href}/*`;
}

function renderNestedItems(
  items: SidebarItem[],
  pathname: string,
  mini: boolean,
  expandedItemIds: string[],
  hasPermission: (permissions: string | string[], requireAll?: boolean) => boolean,
  level: number = 0
): React.ReactNode {
  // First, filter items based on permissions and visibility of nested children
  const visibleItems = items.filter((item) => {
    // 1. Check direct permissions
    const isDirectlyAllowed = !item.permissions || item.permissions.length === 0
      ? true
      : hasPermission(item.permissions, item.requireAll);

    if (!isDirectlyAllowed) {
      return false;
    }

    // 2. If it has nested items, check if at least one is visible
    if (item.nested && item.nested.length > 0) {
      // Recursively check if any child is visible
      const hasVisibleChildren = item.nested.some(child => {
        const isChildAllowed = !child.permissions || child.permissions.length === 0
          ? true
          : hasPermission(child.permissions, child.requireAll);

        if (isChildAllowed) {
          // If child has further nesting, we'd need deeper recursion, but currently we only have 2 levels
          if (child.nested && child.nested.length > 0) {
            return child.nested.some(subChild => 
              !subChild.permissions || subChild.permissions.length === 0 
                ? true 
                : hasPermission(subChild.permissions, subChild.requireAll)
            );
          }
          return true;
        }
        return false;
      });

      return hasVisibleChildren;
    }

    return true;
  });

  return visibleItems.map((item: SidebarItem) => {
    const nestedItems = item.nested ? item.nested.filter(child => {
       return !child.permissions || child.permissions.length === 0
          ? true
          : hasPermission(child.permissions, child.requireAll);
    }) : [];

    const nested = nestedItems.length > 0
      ? (
        <List
          dense
          sx={{
            padding: 0,
            my: 0,
            pl: mini ? 0 : 1,
            minWidth: 240,
          }}
        >
          {renderNestedItems(nestedItems, pathname, mini, expandedItemIds, hasPermission, level + 1)}
        </List>
      )
      : undefined;

      // Mark as selected if using exact match, or if it's a parent item and the current path starts with it
      const isExactMatch = item.nested
        ? pathname.startsWith(item.href)
        : pathname === item.href || (item.href !== '/' && pathname.startsWith(`${item.href}/`));

      return (
        <DashboardSidebarPageItem
          key={item.id}
          id={item.id}
          title={item.title}
          icon={item.icon}
          iconStyle={item.iconStyle}
          href={item.href}
          defaultExpanded={!!item.defaultExpanded || !!matchPath(buildPattern(item.href), pathname)}
          expanded={expandedItemIds.includes(item.id) ? true : undefined}
          nestedNavigation={nested}
          selected={isExactMatch}
        />
      );
    });
}

function renderSidebarItems({
  pathname,
  mini,
  expandedItemIds,
  activeConfig,
  hasPermission,
}: {
  pathname: string;
  mini: boolean;
  expandedItemIds: string[];
  activeConfig: SidebarItem[];
  hasPermission: (permissions: string | string[], requireAll?: boolean) => boolean;
}) {
  return renderNestedItems(activeConfig, pathname, mini, expandedItemIds, hasPermission);
}

export interface DashboardSidebarProps {
  readonly expanded?: boolean;
  readonly setExpanded: (expanded: boolean) => void;
  readonly disableCollapsibleSidebar?: boolean;
  readonly container?: Element;
}

export default function DashboardSidebar({
  expanded = true,
  setExpanded,
  disableCollapsibleSidebar = false,
  container,
}: DashboardSidebarProps) {
  const theme = useTheme();

  const { pathname } = useLocation();

  const { hasPermission } = usePermissions();

  const [expandedItemIds, setExpandedItemIds] = React.useState<string[]>([]);

  // Settings has its own sidebar
  const isInSettings = !!matchPath(`${MAIN_ROUTES.SETTINGS}/*`, pathname);
  const activeConfig = isInSettings ? SETTINGS_SIDEBAR_CONFIG : SIDEBAR_CONFIG;

  const isOverSmViewport = useMediaQuery(theme.breakpoints.up('sm'));
  const isOverMdViewport = useMediaQuery(theme.breakpoints.up('md'));

  const [isFullyExpanded, setIsFullyExpanded] = React.useState(expanded);
  const [isFullyCollapsed, setIsFullyCollapsed] = React.useState(!expanded);

  React.useEffect(() => {
    if (expanded) {
      const drawerWidthTransitionTimeout = setTimeout(() => {
        setIsFullyExpanded(true);
      }, theme.transitions.duration.enteringScreen);

      return () => clearTimeout(drawerWidthTransitionTimeout);
    }

    setIsFullyExpanded(false);

    return () => { };
  }, [expanded, theme.transitions.duration.enteringScreen]);

  React.useEffect(() => {
    if (!expanded) {
      const drawerWidthTransitionTimeout = setTimeout(() => {
        setIsFullyCollapsed(true);
      }, theme.transitions.duration.leavingScreen);

      return () => clearTimeout(drawerWidthTransitionTimeout);
    }

    setIsFullyCollapsed(false);

    return () => { };
  }, [expanded, theme.transitions.duration.leavingScreen]);

  const mini = !disableCollapsibleSidebar && !expanded;

  const handleSetSidebarExpanded = React.useCallback(
    (newExpanded: boolean) => () => {
      setExpanded(newExpanded);
    },
    [setExpanded],
  );

  const handlePageItemClick = React.useCallback(
    (itemId: string, hasNestedNavigation: boolean) => {
      if (hasNestedNavigation && !mini) {
        setExpandedItemIds((previousValue) =>
          previousValue.includes(itemId)
            ? previousValue.filter(
              (previousValueItemId) => previousValueItemId !== itemId,
            )
            : [...previousValue, itemId],
        );
      } else if (!isOverSmViewport && !hasNestedNavigation) {
        setExpanded(false);
      }
    },
    [mini, setExpanded, isOverSmViewport],
  );

  const hasDrawerTransitions =
    isOverSmViewport && (!disableCollapsibleSidebar || isOverMdViewport);

  const getDrawerContent = React.useCallback(
    (viewport: 'phone' | 'tablet' | 'desktop') => (
      <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
        <Toolbar sx={{ px: mini ? 0 : 2 }} disableGutters={mini}>
          <Link
            to={MAIN_ROUTES.OVERVIEW}
            style={{
              textDecoration: 'none',
              width: '100%',
              display: 'flex',
              justifyContent: mini ? 'center' : 'flex-start'
            }}
          >
            <Box
              component="img"
              src={mini ? "/logo-small.svg" : "/logo.svg"}
              alt="Logo"
              sx={{
                pt: mini ? 3 : 2,
                pb: mini ? 3 : 2,
                width: mini ? '100%' : '55%',
                maxWidth: mini ? '32px' : 'none',
                display: 'block',
                ml: mini ? 0 : 1,
                cursor: 'pointer'
              }}
            />
          </Link>
        </Toolbar>
        <Box
          component="nav"
          aria-label={`${viewport.charAt(0).toUpperCase()}${viewport.slice(1)}`}
          sx={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            overflow: 'auto',
            scrollbarGutter: mini ? 'stable' : 'auto',
            overflowX: 'hidden',
            pt: 0,
            ...(hasDrawerTransitions
              ? getDrawerSxTransitionMixin(isFullyExpanded, 'padding')
              : {}),
          }}
        >
          <List
            dense
            sx={{
              padding: 0,
              mb: 4,
              width: mini ? MINI_DRAWER_WIDTH : 'auto',
              transition: (theme) => theme.transitions.create('padding-top', {
                easing: theme.transitions.easing.sharp,
                duration: theme.transitions.duration.enteringScreen,
              }),
            }}
          >
            {renderSidebarItems({
              pathname,
              mini,
              expandedItemIds,
              activeConfig,
              hasPermission,
            })}
          </List>
        </Box>
        <Box sx={{ pl: mini ? 0 : .7, pr: mini ? 0 : 2, pb: 2, display: 'flex', flexDirection: 'column', alignItems: 'center', transition: 'all 0.3s ease-in-out' }}>
          <SupportCard mini={mini} />
          <UserBox mini={mini} />
        </Box>
      </Box>
    ),
    [
      mini,
      hasDrawerTransitions,
      isFullyExpanded,
      expandedItemIds,
      pathname,
      activeConfig,
      hasPermission,
    ],
  );

  const getDrawerSharedSx = React.useCallback(
    (isTemporary: boolean) => {
      const drawerWidth = mini ? MINI_DRAWER_WIDTH : DRAWER_WIDTH;

      return {
        displayPrint: 'none',
        width: drawerWidth,
        flexShrink: 0,
        ...getDrawerWidthTransitionMixin(expanded),
        ...(isTemporary ? { position: 'absolute' } : {}),
        overflow: 'visible', // Ensure root allows overflow
        [`& .MuiDrawer-paper`]: {
          position: isTemporary ? 'absolute' : 'relative',
          width: drawerWidth,
          boxSizing: 'border-box',
          backgroundImage: 'none',
          backgroundColor: 'background.default',
          overflow: 'visible',
          borderRight: '1px solid',
          borderColor: 'divider',
          ...getDrawerWidthTransitionMixin(expanded),
        },
      };
    },
    [expanded, mini],
  );

  const sidebarContextValue = React.useMemo(() => {
    return {
      onPageItemClick: handlePageItemClick,
      mini,
      fullyExpanded: isFullyExpanded,
      fullyCollapsed: isFullyCollapsed,
      hasDrawerTransitions,
    };
  }, [
    handlePageItemClick,
    mini,
    isFullyExpanded,
    isFullyCollapsed,
    hasDrawerTransitions,
  ]);

  return (
    <DashboardSidebarContext.Provider value={sidebarContextValue}>
      <Drawer
        container={container}
        variant="temporary"
        // An open modal hides the rest of the page from screen readers, so only open it where it shows
        open={expanded && !(disableCollapsibleSidebar ? isOverMdViewport : isOverSmViewport)}
        onClose={handleSetSidebarExpanded(false)}
        ModalProps={{
          keepMounted: true, // Better open performance on mobile.
        }}
        sx={{
          display: {
            xs: 'block',
            sm: disableCollapsibleSidebar ? 'block' : 'none',
            md: 'none',
          },
          ...getDrawerSharedSx(true),
        }}
      >
        {getDrawerContent('phone')}
      </Drawer>
      <Drawer
        variant="permanent"
        sx={{
          display: {
            xs: 'none',
            sm: disableCollapsibleSidebar ? 'none' : 'block',
            md: 'none',
          },
          ...getDrawerSharedSx(false),
        }}
      >
        {getDrawerContent('tablet')}
      </Drawer>
      <Drawer
        variant="permanent"
        sx={{
          display: { xs: 'none', md: 'block' },
          ...getDrawerSharedSx(false),
        }}
      >
        {getDrawerContent('desktop')}
      </Drawer>

      {/* Collapse/Expand Button - positioned outside drawer to avoid clipping */}
      <ButtonBase
        aria-label={expanded ? 'Collapse sidebar' : 'Expand sidebar'}
        onClick={handleSetSidebarExpanded(!expanded)}
        sx={{
          position: 'fixed',
          top: '50%',
          left: mini ? MINI_DRAWER_WIDTH - 14 : DRAWER_WIDTH - 14,
          bgcolor: 'background.paper',
          border: '1px solid',
          borderColor: 'divider',
          width: 28,
          height: 28,
          borderRadius: 1,
          zIndex: (theme: Theme) => theme.zIndex.drawer + 2,
          padding: 0,
          display: { xs: 'none', md: 'flex' },
          alignItems: 'center',
          justifyContent: 'center',
          color: 'text.secondary',
          transition: (theme: Theme) => theme.transitions.create('left', {
            easing: theme.transitions.easing.sharp,
            duration: expanded
              ? theme.transitions.duration.enteringScreen
              : theme.transitions.duration.leavingScreen,
          }),
          '&:hover': {
            bgcolor: 'primary.light',
            color: 'primary.main',
          }
        }}
      >
        {expanded ? <IoChevronBackOutline style={{ strokeWidth: 16 }} />
          : <IoChevronForwardOutline style={{ strokeWidth: 16 }} />}
      </ButtonBase>
    </DashboardSidebarContext.Provider>
  );
}
