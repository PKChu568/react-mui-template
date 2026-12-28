import React from 'react';
import { Paper, Box } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { MAIN_ROUTES } from '../../Constants/MainRoutes';
import { useOverviewServices } from './Hooks';
import { ServiceCard, StatCard } from './Components';
import { useGetProjectStatsQuery } from '../../Services/Projects/ProjectsApi';
import { useGetTaskStatsQuery } from '../../Services/Tasks/TasksApi';

const Overview: React.FC = () => {
  const navigate = useNavigate();
  const { services } = useOverviewServices();
  const { data: projectStats, isLoading: projectStatsLoading } = useGetProjectStatsQuery();
  const { data: taskStats, isLoading: taskStatsLoading } = useGetTaskStatsQuery();

  const formatStats = (stats: { status: string; count: number }[] | undefined) => {
    if (!stats) return [];
    return stats.map(stat => ({
      label: stat.status,
      value: stat.count.toString(),
    }));
  };

  const projectStatsFormatted = formatStats(projectStats?.stats);
  const taskStatsFormatted = formatStats(taskStats?.stats);

  return (
    <Paper
      sx={{
        borderRadius: "16px",
        height: { xs: 'auto', lg: '100%' },
        display: "flex",
        flexDirection: "column",
      }}
      elevation={0}
    >

      <Box sx={{ p: 3, flex: 1, display: 'flex', flexDirection: 'column', gap: 3, overflow: { xs: 'auto', lg: 'hidden' } }}>
        {/* Top Section: Service Cards */}
        <Box sx={{ display: 'flex', gap: 3, flexWrap: 'wrap' }}>
          {services.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </Box>

        {/* Bottom Section: Stats */}
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', lg: '1fr 1fr' }, gap: 3 }}>
          <StatCard
            title="Projects"
            stats={projectStatsFormatted}
            loading={projectStatsLoading}
            onExternalLinkClick={() => navigate(`${MAIN_ROUTES.SERVICES}${MAIN_ROUTES.PROJECTS}`)}
          />
          <StatCard
            title="Tasks"
            stats={taskStatsFormatted}
            loading={taskStatsLoading}
            onExternalLinkClick={() => navigate(`${MAIN_ROUTES.SERVICES}${MAIN_ROUTES.PROJECTS}`)}
          />
        </Box>
      </Box>
    </Paper>
  );
};

export default Overview;
