import React from 'react';
import Stack from '@mui/material/Stack';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { matchPath, useLocation, useNavigate } from 'react-router-dom';
import { MAIN_ROUTES } from '@/Constants/MainRoutes';
import { useBreadcrumbNames } from '@/Hooks/useBreadcrumbNames';

interface Breadcrumb {
    title: React.ReactNode;
    path: string;
}

// Paths without a page of their own, and the path their breadcrumb opens instead
const PATHS_WITHOUT_PAGE = [
    // The task list is a tab on the project page
    { pattern: `${MAIN_ROUTES.SERVICES}${MAIN_ROUTES.PROJECTS}/:projectId/${MAIN_ROUTES.TASKS}`, depth: 1 },
];

/**
 * Transforms a string into Title Case, handling hyphens and underscores.
 * Example: "user-management" -> "User Management"
 */
const toTitleCase = (str: string): string => {
    return str
        .split(/[-_]/)
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
        .join(' ');
};

const HeaderBreadcrumbs = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const pathnames = location.pathname.split('/').filter((x) => x);

    // Fetch human-readable names and loading states from the API
    const { names, isLoading } = useBreadcrumbNames();

    const handleBack = () => {
        navigate(-1);
    };

    const breadcrumbs: Breadcrumb[] = pathnames.map((segment, index) => {
        const path = `/${pathnames.slice(0, index + 1).join('/')}`;
        const withoutPage = PATHS_WITHOUT_PAGE.find(({ pattern }) => matchPath(pattern, path));

        return {
            title: isLoading[path]
                ? <span className="loading-dots"></span>
                : names[path] ?? toTitleCase(segment),
            path: withoutPage
                ? `/${pathnames.slice(0, index + 1 - withoutPage.depth).join('/')}`
                : path,
        };
    });

    return (
        <Stack direction="row" alignItems="center" spacing={1} sx={{ ml: 0 }}>
            <IconButton size="small" aria-label="Go back" sx={{ color: 'text.secondary' }} onClick={handleBack}>
                <ArrowBackIcon fontSize="small" />
            </IconButton>

            <Stack direction="row" alignItems="center" spacing={0.5}>
                {breadcrumbs.map((crumb, index) => {
                    const last = index === breadcrumbs.length - 1;

                    return (
                        <React.Fragment key={crumb.path + index}>
                            <Typography
                                variant="body2"
                                color={last ? "primary" : "text.secondary"}
                                fontWeight={last ? 600 : 400}
                                onClick={() => navigate(crumb.path)}
                                sx={{ cursor: 'pointer', '&:hover': { textDecoration: 'underline' } }}
                            >
                                {crumb.title}
                            </Typography>
                            {!last && (
                                <Typography variant="body2" color="text.secondary">
                                    /
                                </Typography>
                            )}
                        </React.Fragment>
                    );
                })}
            </Stack>
        </Stack>
    );
};

export default HeaderBreadcrumbs;
