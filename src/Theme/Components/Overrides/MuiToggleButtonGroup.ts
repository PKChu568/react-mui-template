import { type Components, type Theme } from "@mui/material";

export const MuiToggleButtonGroup: Components<Theme>["MuiToggleButtonGroup"] = {
    styleOverrides: {
        root: ({ theme }) => ({
            padding: '4px',
            borderRadius: '8px',
            border: `1px solid ${theme.palette.divider}`,
            backgroundColor: theme.palette.background.default,
            gap: '4px',
            '& .MuiToggleButtonGroup-grouped': {
                margin: 0,
                border: 0,
                borderRadius: '6px !important',
                '&.Mui-disabled': {
                    border: 0,
                },
            },
        }),
    },
};

export default MuiToggleButtonGroup;
