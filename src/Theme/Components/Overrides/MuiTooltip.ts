import type { Components, Theme } from "@mui/material";

export const MuiTooltip: Components<Theme>['MuiTooltip'] = {
    defaultProps: {
        arrow: true,
    },
    styleOverrides: {
        tooltip: ({ theme }) => ({
            backgroundColor: theme.palette.primary.light,
            color: theme.palette.text.primary,
            [`& .MuiTooltip-arrow`]: {
                color: theme.palette.primary.light,
            },
        }),
        popper: {
            zIndex: 15000,
        },
    },
};
