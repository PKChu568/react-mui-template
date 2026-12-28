
import type { Components, Theme } from '@mui/material/styles';

export const MuiDrawer: Components<Theme>['MuiDrawer'] = {
    styleOverrides: {
        modal: {
            '& .MuiBackdrop-root': {
                backgroundColor: 'rgba(0, 0, 0, 0.15)',
                backdropFilter: 'blur(4px)',
            },
        },
        paper: {
            boxShadow: 'none',
        },
    },
};
