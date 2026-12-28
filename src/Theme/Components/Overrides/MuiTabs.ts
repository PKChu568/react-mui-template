import { type Components, type Theme } from "@mui/material";

export const MuiTabs: Components<Theme>["MuiTabs"] = {
    styleOverrides: {
        root: ({ theme }) => ({
            minHeight: 32,
            borderBottom: `2px solid ${theme.palette.primary.main}`,
        }),
        indicator: {
            display: 'none',
        },
    },
};
