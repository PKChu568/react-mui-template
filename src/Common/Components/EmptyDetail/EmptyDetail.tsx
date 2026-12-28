import React from 'react';
import { Box, Typography } from '@mui/material';
import { PiShieldWarningLight } from 'react-icons/pi';

/** Shown on a detail page when its record can't be loaded. */
export const EmptyDetail: React.FC<{ message: string }> = ({ message }) => (
  <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2, pt: 10 }}>
    <Box component={PiShieldWarningLight} sx={{ color: 'warning.main', fontSize: 80 }} />
    <Typography color="text.secondary">{message}</Typography>
  </Box>
);
