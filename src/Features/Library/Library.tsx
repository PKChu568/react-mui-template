import { Box, Card, CardActionArea, CardContent, Grid, Typography } from '@mui/material';
import { LuBook } from 'react-icons/lu';
import { Link } from 'react-router-dom';
import { Permify } from '@/Common/Components/Permify';
import { MAIN_ROUTES } from '@/Constants/MainRoutes';
import { PERMISSIONS } from '@/Constants/Permissions';

const sections = [
    {
        id: 'books',
        title: 'Books',
        description: 'Add books, open one to see its chapters, and mark chapters as read.',
        icon: <LuBook size={24} />,
        path: `${MAIN_ROUTES.LIBRARY}/${MAIN_ROUTES.BOOKS}`,
        permission: PERMISSIONS.BOOKS_READ,
    },
];

export default function Library() {
    return (
        <Box>
            <Typography variant="h5" component="h1" fontWeight={700} color="text.heading">
                Library
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                Choose a section.
            </Typography>
            <Grid container spacing={2}>
                {sections.map((section) => (
                    <Permify key={section.id} permissions={section.permission}>
                        <Grid size={{ xs: 12, sm: 6, lg: 4 }}>
                            <Card variant="outlined" sx={{ height: '100%' }}>
                                <CardActionArea component={Link} to={section.path} sx={{ height: '100%' }}>
                                    <CardContent>
                                        <Box sx={{ color: 'primary.main', mb: 1 }}>{section.icon}</Box>
                                        <Typography variant="h6" component="h2" color="text.primary">
                                            {section.title}
                                        </Typography>
                                        <Typography variant="body2" color="text.secondary">
                                            {section.description}
                                        </Typography>
                                    </CardContent>
                                </CardActionArea>
                            </Card>
                        </Grid>
                    </Permify>
                ))}
            </Grid>
        </Box>
    );
}
