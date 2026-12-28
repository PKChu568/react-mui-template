import { useAppDispatch, useAppSelector } from '@/Store/hooks';
import { toggleThemeMode } from '@/Store/slices/themeSlice';
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import Brightness4Icon from '@mui/icons-material/Brightness4';
import Brightness7Icon from '@mui/icons-material/Brightness7';

export default function ThemeSwitcher() {
  const dispatch = useAppDispatch();
  const paletteMode = useAppSelector((state) => state.theme.mode);

  const toggleMode = () => {
    dispatch(toggleThemeMode());
  };

  return (
    <Tooltip
      title={`${paletteMode === 'dark' ? 'Light' : 'Dark'} mode`}
      enterDelay={1000}
    >
      <div>
        <IconButton
          size="small"
          aria-label={`Switch to ${paletteMode === 'dark' ? 'light' : 'dark'} mode`}
          onClick={toggleMode}
        >
          {paletteMode === 'dark' ? (
            <Brightness7Icon fontSize="small" />
          ) : (
            <Brightness4Icon fontSize="small" />
          )}
        </IconButton>
      </div>
    </Tooltip>
  );
}
