import { Typography, Button, Container, useTheme } from '@mui/material';

import { useNavigate } from 'react-router-dom';
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutline';

export default function NotFound() {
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
            <ErrorOutlineIcon
                sx={{
                    fontSize: 120,
                    color: theme.palette.primary.main,
                    mb: 4
                }}
            />
            <Typography variant="h1" fontWeight={700} color="text.primary" sx={{ mb: 2 }}>
                404
            </Typography>
            <Typography variant="h4" color="text.secondary" sx={{ mb: 3 }}>
                Oops! The page you're looking for doesn't exist.
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mb: 6, maxWidth: 600 }}>
                It might have been moved or deleted, or perhaps the URL is incorrect. Let's get you back on track.
            </Typography>
            <Button
                variant="contained"
                size="large"
                onClick={() => navigate('/')}
                sx={{
                    px: 4,
                    py: 1.5,
                    borderRadius: 1,
                    textTransform: 'none',
                    fontSize: '1.1rem'
                }}
            >
                Go to Homepage
            </Button>
        </Container>
    );
}
