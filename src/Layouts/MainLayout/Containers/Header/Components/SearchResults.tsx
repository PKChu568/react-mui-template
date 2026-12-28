import { useState } from 'react';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import List from '@mui/material/List';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import Avatar from '@mui/material/Avatar';
import CircularProgress from '@mui/material/CircularProgress';
import useMediaQuery from '@mui/material/useMediaQuery';
import { styled, alpha, useTheme } from '@mui/material/styles';
import { LuBox, LuListChecks } from "react-icons/lu";
import { useGetGlobalSearchQuery } from '@/Services/Search/SearchApi';
import type { IGlobalSearchResult } from '@/Services/Search/IGlobalSearchResult';
import { useNavigateToDeepLink } from '@/Hooks/useNavigateToDeepLink';
import type { Theme } from '@mui/material/styles';

const ResultSectionHeader = styled(Typography)(({ theme }) => ({
    fontSize: '0.85rem',
    fontWeight: 500,
    color: theme.palette.text.secondary,
    padding: theme.spacing(2, 3, 1),
    textTransform: 'capitalize', // Capitalize section headers
}));


const getIconForType = (type: string) => {
    switch (type.toLowerCase()) {
        case 'project': return <LuBox />;
        case 'task': return <LuListChecks />;
        default: return <LuBox />;
    }
};

const getColorForType = (type: string, theme: Theme) => {
    const key = type.toLowerCase();
    // Use the type to find the color, or fallback to default
    if (key in theme.palette.services.searchResult) {
        return theme.palette.services.searchResult[key as keyof typeof theme.palette.services.searchResult];
    }
    return theme.palette.services.searchResult.default;
}

const ENTITY_TYPES = ["project", "task"];

interface SearchResultsProps {
    query: string;
    onResultClick?: () => void;
}

export default function SearchResults({ query, onResultClick }: Readonly<SearchResultsProps>) {
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
    const [selectedFilters, setSelectedFilters] = useState<string[]>([]);
    const { navigateToDeepLink } = useNavigateToDeepLink();

    // Fetch data
    const apiParams = {
        searchTerm: query,
        entityTypes: selectedFilters.length > 0 ? selectedFilters : undefined,
    };

    const { data = [], isFetching } = useGetGlobalSearchQuery(apiParams, { skip: !query });

    const handleFilterToggle = (type: string) => {
        if (selectedFilters.includes(type)) {
            setSelectedFilters(selectedFilters.filter(t => t !== type));
        } else {
            setSelectedFilters([...selectedFilters, type]);
        }
    };

    // Grouping logic
    const groupedResults = data.reduce((acc, item) => {
        const type = item.entityType || 'Other';
        if (!acc[type]) acc[type] = [];
        acc[type].push(item);
        return acc;
    }, {} as Record<string, IGlobalSearchResult[]>);

    const sortedGroups = Object.keys(groupedResults).sort((a, b) => a.localeCompare(b));

    const displayContent = () => {
        if (isFetching) {
            return (
                <Box sx={{ p: 4, display: 'flex', justifyContent: 'center' }}>
                    <CircularProgress size={24} />
                </Box>
            );
        }

        if (data.length === 0 && query) {
            return (
                <Box sx={{ p: 4, textAlign: 'center' }}>
                    <Typography variant="body2" color="text.secondary">No results found for "{query}"</Typography>
                </Box>
            );
        }

        if (!query) {
            return null;
        }

        return sortedGroups.map((group, idx) => (
            <Box key={group}>
                <ResultSectionHeader variant="caption">
                    {group} ({groupedResults[group].length})
                </ResultSectionHeader>
                <List disablePadding>
                    {groupedResults[group].map((item) => (
                        <ListItemButton
                            key={item.id}
                            sx={{ px: 3, py: 1.5 }}
                            onClick={() => {
                                navigateToDeepLink(item.deepLink);
                                if (onResultClick) onResultClick();
                            }}
                        >
                            <ListItemIcon sx={{ minWidth: 40 }}>
                                <Avatar
                                    sx={{
                                        bgcolor: getColorForType(item.entityType, theme),
                                        color: theme.palette.getContrastText(getColorForType(item.entityType, theme)),
                                        width: 36,
                                        height: 36,
                                        '& svg': { fontSize: 18 }
                                    }}
                                >
                                    {getIconForType(item.entityType)}
                                </Avatar>
                            </ListItemIcon>
                            <ListItemText
                                primary={item.title}
                                secondary={item.description || item.entityType}
                                primaryTypographyProps={{ variant: 'body1', fontWeight: 600, color: 'text.primary' }}
                                secondaryTypographyProps={{ variant: 'body2', color: 'text.disabled', noWrap: true }}
                            />
                        </ListItemButton>
                    ))}
                </List>
                {idx < sortedGroups.length - 1 && <Box sx={{ mx: 3, my: 1, borderBottom: `1px solid ${theme.palette.divider}` }} />}
            </Box>
        ));
    };

    return (
        <Box
            sx={{
                bgcolor: 'background.paper',
                borderRadius: '25px',
                boxShadow: '0 10px 40px -5px rgba(0, 0, 0, 0.1)',
                overflow: 'hidden',
                border: `1px solid ${alpha(theme.palette.divider, 0.5)}`,
                maxHeight: '60vh',
                display: 'flex',
                flexDirection: 'column',
            }}
        >
            {/* Filters Header */}
            <Box sx={{ pt: 1.5, pb: 1, pr: 2, pl: 2 }}>
                <Stack direction="row" spacing={1} sx={{
                    overflowX: 'auto',
                    pb: 0.5,
                    justifyContent: isMobile ? 'flex-start' : 'center',
                    // Hide scrollbar but allow verified scrolling
                    '&::-webkit-scrollbar': { display: 'none' },
                    scrollbarWidth: 'none',
                }}>
                    {ENTITY_TYPES.map((label) => {
                        const isSelected = selectedFilters.includes(label);
                        return (
                            <Button
                                key={label}
                                variant={isSelected ? "contained" : "outlined"}
                                color={isSelected ? "primary" : "secondary"}
                                size="small"
                                onClick={() => handleFilterToggle(label)}
                                startIcon={getIconForType(label)}
                                sx={{
                                    fontSize: '0.7rem',
                                    px: 1,
                                    py: 0.1,
                                    minHeight: '24px',
                                    minWidth: 'auto',
                                    whiteSpace: 'nowrap',
                                    textTransform: 'capitalize'
                                }}
                            >
                                {label}
                            </Button>
                        );
                    })}
                </Stack>
            </Box>

            {/* Scrollable Results */}
            <Box sx={{ overflowY: 'auto', flex: 1, pb: 0 }}>
                {displayContent()}
            </Box>
        </Box>
    );
}
