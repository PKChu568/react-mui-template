import { Box, Divider, Typography } from '@mui/material';
import { Permify } from '@/Common/Components/Permify';
import { PERMISSIONS } from '@/Constants/Permissions';
import ThemeSwitcher from '@/Layouts/MainLayout/Containers/ThemeSwitcher/ThemeSwitcher';
import { useAppSelector } from '@/Store/hooks';

export default function Appearance() {
  const themeMode = useAppSelector((state) => state.theme.mode);

  return (
    <Permify permissions={PERMISSIONS.SETTINGS_READ} redirect={true}>
      <Box sx={{ px: 2, py: 1 }}>
        <Typography variant="h5" fontWeight={700} color="text.heading" sx={{ mb: 2 }}>
          Appearance
        </Typography>
        <Divider sx={{ mb: 3 }} />
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Typography variant="body2">
            Theme: {themeMode === 'dark' ? 'Dark' : 'Light'}
          </Typography>
          <ThemeSwitcher />
        </Box>
      </Box>
    </Permify>
  );
}
