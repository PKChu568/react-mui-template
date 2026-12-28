import React, { useState } from 'react';
import { Box, Typography, Stack, Switch, FormControlLabel, Grid, Paper, IconButton, Button, useTheme, Chip } from '@mui/material';
import { Star as StarIcon, StarBorder as StarBorderIcon } from '@mui/icons-material';
import { LuBox } from "react-icons/lu";
import { useAppDispatch, useAppSelector } from '@/Store/hooks';
import { toggleFavorite } from '@/Store/slices/servicesSlice';
import { useNavigate } from 'react-router-dom';
import { MAIN_ROUTES } from '../../Constants/MainRoutes';

interface DetailedService {
    id: string;
    title: string;
    subtitle: string;
    description: string;
    icon: React.ReactNode;
    path: string;
    createPath?: string;
    hideCreate?: boolean;
}

const detailedServices: DetailedService[] = [
    {
        id: 'projects',
        title: 'Projects',
        subtitle: 'Organise work into projects and tasks',
        description: 'Create projects, open one to see its tasks, and mark tasks as done.',
        icon: <LuBox style={{ width: 28, height: 28 }} />,
        path: MAIN_ROUTES.PROJECTS,
        hideCreate: true
    },
];

const DetailedServiceCard: React.FC<{
    service: DetailedService;
    detailView: boolean;
    isFavorite: boolean;
    onToggleFavorite: () => void;
}> = ({ service, detailView, isFavorite, onToggleFavorite }) => {
    const navigate = useNavigate();
    const theme = useTheme();

    const handleNavigate = (path: string) => {
        navigate(path);
    };

    return (
        <Paper
            elevation={0}
            onClick={() => handleNavigate(service.path)}
            sx={{
                p: 3,
                height: '100%',
                position: 'relative',
                border: `1px solid ${theme.palette.divider}`,
                borderRadius: 3,
                display: "flex",
                flexDirection: "column",
                transition: 'all 0.2s',
                cursor: 'pointer',
                '&:hover': {
                    boxShadow: theme.shadows[4],
                    borderColor: theme.palette.text.disabled
                }
            }}
        >
            <Box sx={{ position: 'absolute', top: 16, right: 16 }}>
                <IconButton
                    size="small"
                    onClick={(e) => {
                        e.stopPropagation();
                        onToggleFavorite();
                    }}
                >
                    {isFavorite ? (
                        <StarIcon fontSize="small" sx={{ color: theme.palette.warning.main }} />
                    ) : (
                        <StarBorderIcon fontSize="small" sx={{ color: theme.palette.text.secondary }} />
                    )}
                </IconButton>
            </Box>
            <Stack direction="row" spacing={2} sx={{ mb: detailView ? 2 : 0 }}>
                <Box
                    sx={{
                        width: 56,
                        height: 56,
                        borderRadius: 2,
                        bgcolor: theme.palette.action.hover,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: theme.palette.primary.main,
                    }}
                >
                    {service.icon}
                </Box>
                <Box sx={{ pr: 4 }}>
                    <Typography variant="h6" sx={{ fontWeight: 700, color: theme.palette.text.primary, mb: 0.5 }}>
                        {service.title}
                    </Typography>
                    <Typography variant="body2" sx={{ color: theme.palette.text.secondary, fontWeight: 500 }}>
                        {service.subtitle}
                    </Typography>
                </Box>
            </Stack>

            {detailView && (
                <>
                    <Typography variant="body2" sx={{ color: theme.palette.text.secondary, mb: 3, flex: 1, lineHeight: 1.6 }}>
                        {service.description}
                    </Typography>


                    <Stack direction="row" spacing={1.5} alignItems="center">
                        {!service.hideCreate && (
                            <Button
                                variant="contained"
                                size="small"
                                onClick={(e) => {
                                    e.stopPropagation();
                                    handleNavigate(service.createPath || service.path);
                                }}
                                sx={{
                                    textTransform: 'none',
                                    borderRadius: 2,
                                    boxShadow: 'none',
                                    fontWeight: 600,
                                    px: 3,
                                    bgcolor: theme.palette.primary.main,
                                    '&:hover': {
                                        bgcolor: theme.palette.primary.dark,
                                        boxShadow: 'none'
                                    }
                                }}
                            >
                                Create
                            </Button>
                        )}
                        <Button
                            size="small"
                            onClick={(e) => {
                                e.stopPropagation();
                                handleNavigate(service.path);
                            }}
                            sx={{
                                textTransform: 'none',
                                fontWeight: 600,
                                color: theme.palette.primary.main,
                                p: 0,
                                minWidth: 0,
                                ml: service.hideCreate ? 0 : 1,
                                '&:hover': {
                                    bgcolor: 'transparent',
                                    textDecoration: 'underline'
                                }
                            }}
                        >
                            View
                        </Button>
                    </Stack>
                </>
            )}
        </Paper>
    );
};

const Services: React.FC = () => {
    const [detailView, setDetailView] = useState(true);
    const dispatch = useAppDispatch();
    const favoriteServiceIds = useAppSelector((state) => state.services.favoriteServiceIds);

    const handleToggleFavorite = (id: string) => {
        dispatch(toggleFavorite(id));
    };

    return (
        <Box sx={{ p: { xs: 2, sm: 3 }, width: '100%', height: '100%', overflow: 'auto', bgcolor: 'background.paper' }}>
            {/* Header Section */}
            <Box
                sx={{
                    mb: 4,
                    display: 'flex',
                    flexDirection: { xs: 'column', sm: 'row' },
                    justifyContent: 'space-between',
                    alignItems: { xs: 'flex-start', sm: 'center' },
                    gap: 2
                }}
            >
                <Box>
                    <Typography variant="h4" sx={{ fontWeight: 700, mb: 1, color: 'text.primary' }}>
                        All services
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                        Choose a service to get started.
                    </Typography>
                </Box>

                <FormControlLabel
                    control={
                        <Switch
                            checked={detailView}
                            onChange={(e) => setDetailView(e.target.checked)}
                            color="primary"
                        />
                    }
                    label={
                        <Typography variant="body2" sx={{ fontWeight: 500 }}>
                            Detail view
                        </Typography>
                    }
                />
            </Box>

            <Stack spacing={4}>
                {/* Core services */}
                <Box>
                    <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
                        <Stack direction="row" spacing={1} alignItems="center">
                            <Typography variant="h5" sx={{ fontWeight: 700, fontSize: '1.1rem' }}>Core services</Typography>
                            <Chip label={`${detailedServices.length} ${detailedServices.length === 1 ? 'service' : 'services'}`} size="small" sx={{ bgcolor: 'action.hover', color: 'text.secondary', fontWeight: 500 }} />
                        </Stack>
                    </Stack>

                    <Grid container spacing={3}>
                        {detailedServices.map((service) => (
                            <Grid size={{ xs: 12, sm: 6, lg: 4 }} key={service.id}>
                                <DetailedServiceCard
                                    service={service}
                                    detailView={detailView}
                                    isFavorite={favoriteServiceIds.includes(service.id)}
                                    onToggleFavorite={() => handleToggleFavorite(service.id)}
                                />
                            </Grid>
                        ))}
                    </Grid>
                </Box>
            </Stack>
        </Box>
    );
};

export default Services;
