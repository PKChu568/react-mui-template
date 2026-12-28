import React, { useEffect, useState } from 'react';
import { Box, Typography, Button, Paper, useTheme } from '@mui/material';
import { alpha } from '@mui/material/styles';
import { SUPPORT_URL } from '@/Constants/constants';
import { useAppDispatch, useAppSelector } from '@/Store/hooks';
import { selectIsSupportCardVisible, setSupportCardVisible } from '@/Store/slices/layoutSlice';

interface SupportCardProps {
    mini?: boolean;
}

const SupportCard: React.FC<SupportCardProps> = ({ mini = false }) => {
    const theme = useTheme();
    const dispatch = useAppDispatch();
    const isSupportCardVisible = useAppSelector(selectIsSupportCardVisible);
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        if (mini) {
            setVisible(false);
        } else {
            const timer = setTimeout(() => setVisible(true), 300);
            return () => clearTimeout(timer);
        }
    }, [mini]);

    if (mini || !isSupportCardVisible) return null;

    const bgGradient = `linear-gradient(180deg, ${alpha(theme.palette.background.default, 0)} 39%, ${alpha(theme.palette.background.paper, 1)} 81%),
    linear-gradient(90deg, ${alpha(theme.palette.primary.main, 0.15)} 6%, ${alpha(theme.palette.background.paper, 0.12)} 34%, ${alpha(theme.palette.background.paper, 0.12)} 64%, ${alpha(theme.palette.secondary.main, 0.15)} 82%)`;

    return (
        <Paper
            elevation={0}
            sx={{
                width: '100%',
                opacity: visible ? 1 : 0,
                transition: 'opacity 0.5s ease-in-out',
                px: 2,
                pt: 3,
                pb: 1,
                borderRadius: 1,
                background: bgGradient,
                border: `1px solid ${theme.palette.divider}`,
                mb: 1,
                display: 'flex',
                flexDirection: 'column',
                gap: 1.5,
            }}
        >
            <Typography variant='h6' fontWeight="500" color="text.primary" sx={{ fontSize: 18 }}>
                Need Support?
            </Typography>

            <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.5, fontSize: 12, pb: 2 }}>
                Browse the component library this app is built with
            </Typography>

            <Box display="flex" alignItems="center" justifyContent="space-between" mt={1}>
                <Button
                    variant="outlined"
                    size="small"
                    href={SUPPORT_URL}
                    target="_blank"
                    rel="noreferrer"
                    sx={{
                        borderColor: theme.palette.divider,
                        bgcolor: theme.palette.background.paper,
                        borderRadius: 1.5,
                        px: 2,
                        py: 1,
                        fontWeight: 500,
                        fontSize: 12,
                        '&:hover': {
                            bgcolor: alpha(theme.palette.action.hover, 0.8),
                            borderColor: theme.palette.grey[300]
                        }
                    }}
                >
                    Open MUI docs
                </Button>
                <Button
                    variant="text"
                    size="small"
                    onClick={() => dispatch(setSupportCardVisible(false))}
                    sx={{
                        textTransform: 'none',
                        color: 'text.secondary',
                        minWidth: 'auto',
                        fontWeight: 500,
                        fontSize: 12,
                        '&:hover': {
                            bgcolor: 'transparent',
                            color: 'text.primary'
                        }
                    }}
                >
                    Close
                </Button>
            </Box>
        </Paper>
    );
};

export default SupportCard;
