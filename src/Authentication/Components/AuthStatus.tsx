import React from 'react';
import { Box, Button, Typography } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import { waveform } from 'ldrs';

waveform.register();

interface AuthStatusProps {
  error?: string;
  onRetry?: () => void;
}

/** Full-page message shown while signing in, or when sign-in fails. */
export const AuthStatus: React.FC<AuthStatusProps> = ({ error, onRetry }) => {
  const theme = useTheme();

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        height: '100vh',
        gap: 2,
      }}
    >
      {error ? (
        <>
          <Typography variant="h5" component="h1" fontWeight={700}>Sign-in failed</Typography>
          <Typography color="text.secondary">{error}</Typography>
          <Button variant="contained" onClick={onRetry}>Try again</Button>
        </>
      ) : (
        <>
          <l-waveform size="35" stroke="3.5" speed="1" color={theme.palette.primary.main}></l-waveform>
          <div>Signing in...</div>
        </>
      )}
    </Box>
  );
};
