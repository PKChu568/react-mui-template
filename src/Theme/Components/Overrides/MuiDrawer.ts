
import type { Components, Theme } from '@mui/material/styles';

export const MuiDrawer: Components<Theme>['MuiDrawer'] = {
    styleOverrides: {
        modal: {
            '& .MuiBackdrop-root': {
                backdropFilter: 'blur(4px)',
            },
        },
        paper: {
            boxShadow: 'none',
        },
    },
};
