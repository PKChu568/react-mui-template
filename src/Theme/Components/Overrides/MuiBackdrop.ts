import { alpha, type Components, type Theme } from "@mui/material";

export const MuiBackdrop: Components<Theme>["MuiBackdrop"] = {
    styleOverrides: {
        root: ({ theme }) => ({
            '&:not(.MuiBackdrop-invisible)': {
                backgroundColor: alpha(theme.palette.common.black, 0.4),
            },
        }),
    },
};
