import { Typography, Button, Container, useTheme } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import GppBadIcon from '@mui/icons-material/GppBad';
import { MAIN_ROUTES } from '../../../Constants/MainRoutes';

export default function Unauthorized() {
    const navigate = useNavigate();
    const theme = useTheme();

    return (
        <Container
            maxWidth="md"
            sx={{
                height: '100vh',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                textAlign: 'center'
            }}
        >
            <GppBadIcon
                sx={{
                    fontSize: 120,
                    color: theme.palette.error.main,
                    mb: 4
                }}
            />
            <Typography variant="h1" fontWeight={700} color="text.primary" sx={{ mb: 2 }}>
                403
            </Typography>
            <Typography variant="h4" color="text.secondary" sx={{ mb: 3 }}>
                Unauthorized Access
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mb: 6, maxWidth: 600 }}>
                You do not have the necessary permissions to view this page. If you believe this is an error, please contact your administrator.
            </Typography>
            <Button
                variant="contained"
                size="large"
                onClick={() => navigate(MAIN_ROUTES.OVERVIEW)}
                sx={{
                    px: 4,
                    py: 1.5,
                    borderRadius: 1,
                    textTransform: 'none',
                    fontSize: '1.1rem'
                }}
            >
                Back to Overview
            </Button>
        </Container>
    );
}
