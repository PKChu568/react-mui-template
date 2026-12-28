import { Box, Button, Chip, Stack, Typography } from '@mui/material';
import { Link, useNavigate } from 'react-router-dom';
import { ENV } from '@/Constants/Env';
import { MAIN_ROUTES } from '@/Constants/MainRoutes';
import { useGetBookStatsQuery } from '@/Services/Books';
import { useGetChapterStatsQuery } from '@/Services/Chapters';
import { StatCard } from './Components';

const LIBRARIES = ['React 19', 'TypeScript', 'MUI 7', 'RTK Query', 'React Router 7', 'Vite 7'];

const START_HERE = [
  { text: 'Name your app', file: 'src/Constants/AppName.ts' },
  { text: 'Change the colours', file: 'src/Theme/Palette/Colors/BaseColors.ts' },
  { text: 'Edit the sidebar links', file: 'src/Layouts/MainLayout/Containers/SideBar/Config/SidebarConfig.ts' },
  { text: 'Build your feature beside the example', file: 'src/Features/Library/' },
];

const BOOKS_PATH = `${MAIN_ROUTES.LIBRARY}/${MAIN_ROUTES.BOOKS}`;

const toStats = (stats: { status: string; count: number }[] = []) =>
  stats.map(({ status, count }) => ({ label: status, value: count }));

export default function Overview() {
  const navigate = useNavigate();
  const { data: bookStats, isLoading: bookStatsLoading } = useGetBookStatsQuery();
  const { data: chapterStats, isLoading: chapterStatsLoading } = useGetChapterStatsQuery();

  return (
    <Stack spacing={3} sx={{ maxWidth: 880 }}>
      <Box>
        <Typography variant="h4" component="h1" fontWeight={700} color="text.heading">
          {ENV.appName}
        </Typography>
        <Typography color="text.secondary" sx={{ mt: 1, mb: 2 }}>
          A starting point for React apps, with an example library you can copy and then delete.
        </Typography>
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
          {LIBRARIES.map((library) => (
            <Chip key={library} label={library} size="small" variant="outlined" />
          ))}
        </Box>
      </Box>

      <Box>
        <Typography variant="h6" component="h2">Start here</Typography>
        <Box component="ol" sx={{ pl: 2.5, my: 1 }}>
          {START_HERE.map(({ text, file }) => (
            <Box component="li" key={file} sx={{ mb: 1 }}>
              <Typography variant="body2">{text}</Typography>
              <Typography variant="body2" color="text.secondary" sx={{ fontFamily: 'monospace', wordBreak: 'break-all' }}>
                {file}
              </Typography>
            </Box>
          ))}
        </Box>
        <Button component={Link} to={MAIN_ROUTES.LIBRARY} variant="contained">
          Open the example library
        </Button>
      </Box>

      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2 }}>
        <StatCard title="Books" stats={toStats(bookStats?.stats)} loading={bookStatsLoading} onExternalLinkClick={() => navigate(BOOKS_PATH)} />
        <StatCard title="Chapters" stats={toStats(chapterStats?.stats)} loading={chapterStatsLoading} onExternalLinkClick={() => navigate(BOOKS_PATH)} />
      </Box>
    </Stack>
  );
}
