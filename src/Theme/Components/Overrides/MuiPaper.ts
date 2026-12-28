import { type Components, type Theme } from "@mui/material";

export const MuiPaper: Components<Theme>["MuiPaper"] = {
    styleOverrides: {
        root: {
            // Keep dark surfaces flat (no elevation overlay)
            backgroundImage: 'none',
        },
    },
};
