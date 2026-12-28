import { type Components, type Theme } from "@mui/material";

export const MuiTab: Components<Theme>["MuiTab"] = {
    styleOverrides: {
        root: ({ theme }) => ({
            textTransform: 'none',
            fontSize: '12px',
            minHeight: 32,
            minWidth: 160,
            paddingLeft: theme.spacing(3),
            paddingRight: theme.spacing(3),
            borderTopLeftRadius: theme.shape.borderRadius,
            borderTopRightRadius: theme.shape.borderRadius,
            '&.Mui-selected': {
                backgroundColor: theme.palette.primary.main,
                color: theme.palette.primary.contrastText,
            },
        }),
    },
};
