import { styled } from '@mui/material/styles';
import MuiAppBar from '@mui/material/AppBar';
import IconButton from '@mui/material/IconButton';
import Toolbar from '@mui/material/Toolbar';
import Stack from '@mui/material/Stack';
import { FiBell, FiMenu, FiSearch } from 'react-icons/fi';
import Badge from '@mui/material/Badge';
import React, { useState } from 'react';
import HeaderBreadcrumbs from './Components/HeaderBreadcrumbs';
import GlobalSearch from './Components/GlobalSearch';
import Notifications from './Components/Notifications';
import { useGetUnreadCountQuery } from '@/Services/Notification/NotificationApi';


const AppBar = styled(MuiAppBar)(({ theme }) => ({
  borderWidth: 0,
  boxShadow: 'none',
  padding: '10px 0 10px 0',
  borderBottom: `1px solid ${theme.palette.divider}`,
  backgroundImage: 'none', // remove dark-mode elevation overlay
}));

interface HeaderProps {
  onMenuClick: () => void;
}

export default function Header({ onMenuClick }: Readonly<HeaderProps>) {
  const [searchDialogOpen, setSearchDialogOpen] = useState(false);
  const [notificationsAnchorEl, setNotificationsAnchorEl] = useState<HTMLButtonElement | null>(null);
  
  const { data } = useGetUnreadCountQuery();
  const unreadCount = data?.unreadCount || 0;

  const handleSearchClick = () => {
    setSearchDialogOpen(true);
  };

  const handleSearchDialogClose = () => {
    setSearchDialogOpen(false);
  };

  const handleNotificationsClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setNotificationsAnchorEl(event.currentTarget);
  };

  const handleNotificationsClose = () => {
    setNotificationsAnchorEl(null);
  };

  return (
    <AppBar elevation={0} position="sticky" sx={{ displayPrint: 'none', bgcolor: 'background.default' }}>
      <Toolbar sx={{ backgroundColor: 'inherit' }}>
        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="center"
          sx={{
            flexWrap: 'wrap',
            width: '100%',
          }}
        >
          {/* Left Side: Back Arrow + Breadcrumbs */}
          <Stack direction="row" alignItems="center">
            {/* Larger screens use the button on the edge of the sidebar */}
            <IconButton
              aria-label="Open menu"
              onClick={onMenuClick}
              sx={{ color: 'text.secondary', display: { md: 'none' } }}
            >
              <FiMenu size={20} />
            </IconButton>
            <HeaderBreadcrumbs />
          </Stack>

          {/* Right Side: Search + Notifications */}
          <Stack
            direction="row"
            alignItems="center"
            spacing={1}
            sx={{ marginLeft: 'auto', mr: 1 }}
          >
            <IconButton size="medium" sx={{ color: 'text.secondary' }} aria-label="Search" onClick={handleSearchClick}>
              <FiSearch size={20} />
            </IconButton>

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
      <GlobalSearch open={searchDialogOpen} onClose={handleSearchDialogClose} />
      <Notifications
        anchorEl={notificationsAnchorEl}
        open={Boolean(notificationsAnchorEl)}
        onClose={handleNotificationsClose}
      />
    </AppBar>
  );
}
