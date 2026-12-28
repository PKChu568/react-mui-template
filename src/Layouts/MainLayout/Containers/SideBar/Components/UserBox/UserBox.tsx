import { useContext, useId, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Avatar, Box, ButtonBase, Menu, MenuItem } from '@mui/material';
import { useSession } from '@/Authentication/SessionContext';
import { TruncatedText } from '@/Common/Components/TruncatedText';
import { MAIN_ROUTES } from '@/Constants/MainRoutes';
import { useProfilePicture } from '@/Hooks/useProfilePicture';
import { api } from '@/Services/Functions/BaseApi';
import { useGetCurrentUserQuery } from '@/Services/Users';
import { useAppDispatch } from '@/Store/hooks';
import DashboardSidebarContext from '../../context/DashboardSidebarContext';

interface UserBoxProps {
  mini?: boolean;
}

export default function UserBox({ mini = false }: UserBoxProps) {
  const { data: user, isError } = useGetCurrentUserQuery();
  const { imageUrl: pictureUrl } = useProfilePicture(user?.userId, user?.profilePictureUrl);
  const { authEnabled, signOut } = useSession();
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const sidebar = useContext(DashboardSidebarContext);
  const menuId = useId();
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
  const open = Boolean(anchorEl);

  const name = user ? `${user.firstName} ${user.lastName}` : isError ? 'Guest' : 'Loading...';
  const initials = `${user?.firstName?.[0] ?? ''}${user?.lastName?.[0] ?? ''}`.toUpperCase() || 'U';
  const closeMenu = () => setAnchorEl(null);

  const handleAccount = () => {
    closeMenu();
    navigate(`${MAIN_ROUTES.SETTINGS}/${MAIN_ROUTES.ACCOUNT}`);
    // Closes the sidebar on phones, as the page links do
    sidebar?.onPageItemClick('account', false);
  };

  const handleSignOut = async () => {
    // Clear RTK Query cache before logout
    dispatch(api.util.resetApiState());
    try {
      await signOut();
    } catch {
      // The menu closes even if the redirect fails
    }
    closeMenu();
  };

  return (
    <>
      <ButtonBase
        aria-label="Open user menu"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={open ? menuId : undefined}
        onClick={(event) => setAnchorEl(event.currentTarget)}
        sx={{
          width: mini ? 'auto' : '100%',
          p: mini ? 0.5 : 1,
          gap: 1.5,
          justifyContent: 'flex-start',
          textAlign: 'left',
          borderRadius: 1,
          '&:hover, &.Mui-focusVisible': { bgcolor: 'action.hover' },
        }}
      >
        <Avatar
          src={pictureUrl}
          alt=""
          sx={{ width: 32, height: 32, fontSize: 14, fontWeight: 600, bgcolor: 'primary.light', color: 'primary.main' }}
        >
          {initials}
        </Avatar>
        {!mini && (
          <Box sx={{ flex: 1, minWidth: 0 }}>
            <TruncatedText text={name} variant="subtitle2" color="text.primary" sx={{ display: 'block' }} />
            <TruncatedText text={user?.roleName ?? ''} variant="caption" color="text.secondary" sx={{ display: 'block' }} />
          </Box>
        )}
      </ButtonBase>

      <Menu
        id={menuId}
        anchorEl={anchorEl}
        open={open}
        onClose={closeMenu}
        anchorOrigin={{ vertical: 'top', horizontal: 'left' }}
        transformOrigin={{ vertical: 'bottom', horizontal: 'left' }}
        slotProps={{ paper: { sx: { minWidth: 180 } } }}
      >
        <MenuItem onClick={handleAccount}>Account</MenuItem>
        {authEnabled && <MenuItem onClick={() => void handleSignOut()}>Sign out</MenuItem>}
      </Menu>
    </>
  );
}
