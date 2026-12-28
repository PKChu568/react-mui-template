import { styled } from '@mui/material/styles';
import MuiAppBar from '@mui/material/AppBar';
import IconButton from '@mui/material/IconButton';
import Toolbar from '@mui/material/Toolbar';
import Stack from '@mui/material/Stack';
import { FiBell, FiMenu } from 'react-icons/fi';
import { LuPanelLeftClose, LuPanelLeftOpen } from 'react-icons/lu';
import useMediaQuery from '@mui/material/useMediaQuery';
import Badge from '@mui/material/Badge';
import React, { useState } from 'react';
import HeaderBreadcrumbs from './Components/HeaderBreadcrumbs';
import CommandPalette from './Components/CommandPalette';
import Notifications from './Components/Notifications';
import { useGetUnreadCountQuery } from '@/Services/Notification/NotificationApi';


const AppBar = styled(MuiAppBar)(({ theme }) => ({
  borderWidth: 0,
  boxShadow: 'none',
  borderBottom: `1px solid ${theme.palette.divider}`,
  backgroundImage: 'none', // remove dark-mode elevation overlay
}));

interface HeaderProps {
  sidebarExpanded: boolean;
  onMenuClick: () => void;
}

export default function Header({ sidebarExpanded, onMenuClick }: Readonly<HeaderProps>) {
  const isDesktop = useMediaQuery((theme) => theme.breakpoints.up('md'));
  const toggleLabel = sidebarExpanded ? 'Collapse sidebar' : 'Expand sidebar';
  const PanelIcon = sidebarExpanded ? LuPanelLeftClose : LuPanelLeftOpen;
  const [notificationsAnchorEl, setNotificationsAnchorEl] = useState<HTMLButtonElement | null>(null);
  
  const { data } = useGetUnreadCountQuery();
  const unreadCount = data?.unreadCount || 0;

  const handleNotificationsClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setNotificationsAnchorEl(event.currentTarget);
  };

  const handleNotificationsClose = () => {
    setNotificationsAnchorEl(null);
  };

  return (
    <AppBar elevation={0} position="sticky" sx={{ displayPrint: 'none', bgcolor: 'background.paper' }}>
      {/* 56px matches the sidebar's logo row and the top of the side drawers */}
      <Toolbar sx={{ backgroundColor: 'inherit', minHeight: '56px !important', px: { xs: 1, md: 2 } }}>
        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="center"
          sx={{
            width: '100%',
          }}
        >
          {/* Left side: sidebar toggle and breadcrumbs */}
          <Stack direction="row" alignItems="center" spacing={1} sx={{ minWidth: 0 }}>
            <IconButton
              aria-label={isDesktop ? toggleLabel : 'Open menu'}
              onClick={onMenuClick}
              sx={{ color: 'text.secondary' }}
            >
              {isDesktop ? <PanelIcon size={20} /> : <FiMenu size={20} />}
            </IconButton>
            <HeaderBreadcrumbs />
          </Stack>

          {/* Right side: search and notifications */}
          <Stack
            direction="row"
            alignItems="center"
            spacing={1}
            sx={{ marginLeft: 'auto' }}
          >
            <CommandPalette />

            <IconButton
              size="medium"
              sx={{ color: 'text.secondary' }}
              aria-label="Notifications"
              onClick={handleNotificationsClick}
            >
              <Badge
                badgeContent={unreadCount}
                color="error"
                invisible={unreadCount === 0}
                sx={{
                  '& .MuiBadge-badge': {
                    top: 2,
                    right: 2,
                    fontSize: '0.65rem',
                    minWidth: '18px',
                    height: '18px',
                  }
                }}
              >
                <FiBell size={20} />
              </Badge>
            </IconButton>
          </Stack>
        </Stack>
      </Toolbar>
      <Notifications
        anchorEl={notificationsAnchorEl}
        open={Boolean(notificationsAnchorEl)}
        onClose={handleNotificationsClose}
      />
    </AppBar>
  );
}
