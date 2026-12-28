import React from 'react';
import { Box, Typography, IconButton, Skeleton } from '@mui/material';
import { LuExternalLink } from 'react-icons/lu';

interface Stat {
  label: string;
  value: string | number;
}

interface StatCardProps {
  title: string;
  stats: Stat[];
  onExternalLinkClick?: () => void;
  loading?: boolean;
}

export const StatCard: React.FC<StatCardProps> = ({ title, stats, onExternalLinkClick, loading = false }) => {
  if (loading) {
    return (
      <Box
        sx={{
          p: 2,
          border: '1px solid',
          borderColor: 'divider',
          borderRadius: 2,
          flex: 1,
          position: 'relative',
        }}
      >
        <Skeleton variant="text" width="60%" height={24} sx={{ mb: 1.5 }} />
        <Box sx={{ display: 'flex', gap: 2 }}>
          {Array.from({ length: 3 }).map((_, index) => (
            <React.Fragment key={index}>
              {index > 0 && <Box sx={{ borderLeft: 1, borderColor: 'divider' }} />}
              <Box sx={{ flex: 1 }}>
                <Skeleton variant="text" width="50%" height={14} sx={{ mb: 0.5 }} />
                <Skeleton variant="text" width="80%" height={32} />
              </Box>
            </React.Fragment>
          ))}
        </Box>
      </Box>
    );
  }

  return (
    <Box
      sx={{
        p: 2,
        border: '1px solid',
        borderColor: 'divider',
        borderRadius: 2,
        flex: 1,
        position: 'relative',
        '&:hover .external-link-icon': {
          opacity: 1,
        },
      }}
    >
      <IconButton
        className="external-link-icon"
        size="small"
        aria-label={`Open ${title}`}
        onClick={onExternalLinkClick}
        sx={{
          position: 'absolute',
          top: 8,
          right: 8,
          opacity: { xs: 1, lg: 0 },
          transition: 'opacity 0.2s',
          border: '1px solid',
          borderColor: 'divider',
          borderRadius: '6px',
          width: 32,
          height: 32,
        }}
      >
        <LuExternalLink size={16} />
      </IconButton>
      <Typography variant="h6" fontWeight={600} mb={1.5} fontSize="0.9rem" color="text.primary">
        {title}
      </Typography>
      {stats.length === 0 ? (
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: 60 }}>
          <Typography variant="body2" color="text.secondary">
            No data to load
          </Typography>
        </Box>
      ) : (
        <Box sx={{ display: 'flex', gap: 2 }}>
          {stats.map((stat, index) => (
            <React.Fragment key={stat.label}>
              {index > 0 && <Box sx={{ borderLeft: 1, borderColor: 'divider' }} />}
              <Box sx={{ flex: 1 }}>
                <Typography variant="caption" color="text.secondary" fontSize="0.7rem" display="block" mb={0.5}>
                  {stat.label}
                </Typography>
                <Typography variant="h6" fontWeight={700} color="text.primary" fontSize="2rem">
                  {stat.value}
                </Typography>
              </Box>
            </React.Fragment>
          ))}
        </Box>
      )}
    </Box>
  );
};
