import type { Components, Theme } from '@mui/material';

export const MuiMenuItem: Components<Theme>['MuiMenuItem'] = {
    defaultProps: {
        dense: true,
    },
    styleOverrides: {
        root: ({ theme }) => ({
            fontSize: '0.875rem',
            minHeight: 'auto',
            paddingTop: theme.spacing(0.5),
            paddingBottom: theme.spacing(0.5),
            paddingLeft: theme.spacing(1.5),
            paddingRight: theme.spacing(1.5),
            borderRadius: theme.shape.borderRadius,
            display: 'flex',
            alignItems: 'center',
            gap: theme.spacing(1.5),
            fontWeight: 500,
            color: theme.palette.text.secondary,
            '&:hover': {
                backgroundColor: theme.palette.action.hover,
            },
            // Icon styling
            '& .MuiSvgIcon-root': {
                fontSize: '1.25rem',
                color: theme.palette.text.secondary,
            },
        }),
    },
};
