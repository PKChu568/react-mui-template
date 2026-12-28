import { useMemo } from 'react';
import { LocalizationProvider } from '@mui/x-date-pickers';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { ThemeGenerator } from './Theme/ThemeGenerator';
import { DarkMuiPalette, LightMuiPalette } from './Theme/Palette';
import { MainLayout } from './Layouts/MainLayout/MainLayout';
import { ToastProvider } from '@/Common/Components/ToastMessages';
import { useAppSelector } from '@/Store/hooks';

function App() {
  const themeMode = useAppSelector((state) => state.theme.mode);
  const theme = useMemo(
    () => ThemeGenerator(themeMode === 'dark' ? DarkMuiPalette : LightMuiPalette),
    [themeMode],
  );

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline enableColorScheme />
      <LocalizationProvider dateAdapter={AdapterDayjs}>
        <ToastProvider>
          <MainLayout />
        </ToastProvider>
      </LocalizationProvider>
    </ThemeProvider>
  );
}

export default App;
