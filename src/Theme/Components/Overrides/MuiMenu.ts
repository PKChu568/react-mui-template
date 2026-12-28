import type { Components, Theme } from '@mui/material';

export const MuiMenu: Components<Theme>['MuiMenu'] = {
    defaultProps: {
        anchorOrigin: {
            vertical: 'bottom',
            horizontal: 'right',
        },
        transformOrigin: {
            vertical: 'top',
            horizontal: 'right',
        },
    },
    styleOverrides: {
        paper: ({ theme }) => ({
            borderRadius: theme.shape.borderRadius,
            minWidth: 100,
            marginTop: theme.spacing(0.5),
            border: `1px solid ${theme.palette.divider}`,
            boxShadow: theme.shadows[3],
        }),
        list: {
            padding: 0,
        },
    },
};
