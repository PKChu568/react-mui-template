import { type Components, type Theme } from '@mui/material/styles';

export const MuiDialog: Components<Theme>['MuiDialog'] = {
    styleOverrides: {
        paper: ({ theme }) => ({
            borderRadius: theme.shape.borderRadius,
            border: `1px solid ${theme.palette.divider}`,
            boxShadow: theme.shadows[8],
            padding: 0,
            overflow: 'hidden',
        }),
    },
    defaultProps: {
        slotProps: {
            backdrop: {
                sx: {
                    backdropFilter: 'blur(4px)',
                },
            },
        },
    },
};

export const MuiDialogTitle: Components<Theme>['MuiDialogTitle'] = {
    styleOverrides: {
        root: ({ theme }) => ({
            padding: theme.spacing(2, 3),
            fontSize: '1.25rem',
            fontWeight: 600,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            color: theme.palette.text.primary,
        }),
    },
};

export const MuiDialogContent: Components<Theme>['MuiDialogContent'] = {
    styleOverrides: {
        root: ({ theme }) => ({
            padding: theme.spacing(3),
            // Remove bottom border/divider by default
            borderBottom: 'none',
        }),
        dividers: ({ theme }) => ({
            borderTop: `1px solid ${theme.palette.divider}`,
            borderBottom: 'none',
        }),
    },
};

export const MuiDialogActions: Components<Theme>['MuiDialogActions'] = {
    styleOverrides: {
        root: ({ theme }) => ({
            padding: theme.spacing(2, 3),
            justifyContent: 'flex-end',
            gap: theme.spacing(2),
        }),
    },
};
