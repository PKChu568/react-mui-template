import { Box, Skeleton } from '@mui/material';

export const DetailPageSkeleton = () => {
    return (
        <Box sx={{
            mt: 2,
            mb: '28px',
            height: 'calc(100vh - 28px - 16px)',
            display: 'flex',
            flexDirection: 'column',
        }}>
            {/* InfoCard Skeleton */}
            <Box sx={{
                bgcolor: 'background.paper',
                borderRadius: 4,
                px: 4,
                py: 3,
                mx: 3.5,
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                border: '1px solid',
                borderColor: 'divider',
            }}>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                    <Skeleton variant="text" width={200} height={32} animation="wave" />
                    <Skeleton variant="text" width={150} height={24} animation="wave" />
                </Box>
                <Skeleton variant="rectangular" width={120} height={36} sx={{ borderRadius: 1 }} animation="wave" />
            </Box>

            {/* Single large skeleton for tabs and content area */}
            <Box sx={{ mt: '32px', mx: 3.5, flex: 1 }}>
                <Skeleton
                    variant="rectangular"
                    width="100%"
                    height="100%"
                    sx={{
                        borderRadius: 2,
                        bgcolor: 'action.hover'
                    }}
                    animation="wave"
                />
            </Box>
        </Box>
    );
};
