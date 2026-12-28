import React from 'react';
import { Box, Typography } from '@mui/material';

interface DetailRowProps {
  label: string;
  value: React.ReactNode;
}

export const DetailRow: React.FC<DetailRowProps> = ({ label, value }) => (
  <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: { xs: 1, sm: 4 } }}>
    <Typography sx={{ fontSize: 14, color: 'text.primary', minWidth: { xs: 110, sm: 180 } }}>{label}</Typography>
    <Typography sx={{ fontSize: 14, color: 'text.primary' }}>:</Typography>
    <Typography component="div" sx={{ fontSize: 14, color: 'text.secondary' }}>{value}</Typography>
  </Box>
);
