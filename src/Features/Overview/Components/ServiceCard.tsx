import React from 'react';
import { Card, CardContent, Box, Typography } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import type { IOverviewService } from '../Hooks/useOverviewServices';

interface ServiceCardProps {
  service: IOverviewService;
}

export const ServiceCard: React.FC<ServiceCardProps> = ({ service }) => {
  const navigate = useNavigate();

  return (
    <Card
      onClick={() => navigate(service.path)}
      sx={{
        flex: '1 1 calc(20% - 19.2px)',
        minWidth: 200,
        display: 'flex',
        flexDirection: 'column',
        borderRadius: "16px",
        bgcolor: service.bgColor,
        cursor: 'pointer',
        transition: 'transform 0.2s ease-in-out, box-shadow 0.2s ease-in-out',
        '&:hover': {
          transform: 'translateY(-2px)',
        },
      }}
      elevation={0}
    >
      <CardContent sx={{ p: 3 }}>
        <Box
          sx={{
            width: 56,
            height: 56,
            borderRadius: "16px",
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            bgcolor: service.bgColor,
            mb: 2,
            boxShadow: '0px 2px 4px rgba(0, 0, 0, 0.08)',
          }}
        >
          {service.icon}
        </Box>
        <Typography variant="h6" fontWeight={600} gutterBottom>
          {service.title}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {service.subtitle}
        </Typography>
      </CardContent>
    </Card>
  );
};
