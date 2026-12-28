import { type Components, type Theme } from "@mui/material";

export const MuiPopover: Components<Theme>["MuiPopover"] = {
    styleOverrides: {
        paper: ({ theme }) => ({
            border: `1px solid ${theme.palette.divider}`,
        }),
    },
};
