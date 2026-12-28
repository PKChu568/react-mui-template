import { type Components, type Theme } from "@mui/material";

export const MuiAccordion: Components<Theme>["MuiAccordion"] = {
    styleOverrides: {
        root: ({ theme }) => ({
            boxShadow: 'none',
            border: `1px solid ${theme.palette.divider}`,
            borderRadius: '8px !important', // Force border radius
            '&:before': {
                display: 'none',
            },
        }),
    },
};

export const MuiAccordionSummary: Components<Theme>["MuiAccordionSummary"] = {
    styleOverrides: {
        root: ({ theme }) => ({
            borderRadius: '8px',
            minHeight: 30,
            height: 40,
            paddingRight: theme.spacing(1), // Move icon closer to right
            fontWeight: "400",
            '& .MuiTypography-root': {
                fontWeight: 'inherit',
            },
            alignItems: 'center',
            '&.Mui-expanded': {
                minHeight: 30,
                height: 40,
                borderBottomLeftRadius: 0,
                borderBottomRightRadius: 0,
                margin: 0,
                backgroundColor: theme.palette.background.default,
            },
        }),
        content: {
            margin: '4px 0',
            '&.Mui-expanded': {
                margin: '4px 0',
            },
        },
    },
};

export const MuiAccordionDetails: Components<Theme>["MuiAccordionDetails"] = {
    styleOverrides: {
        root: ({ theme }) => ({
            borderTop: 'none',
            backgroundColor: theme.palette.background.default,
        }),
    },
};
