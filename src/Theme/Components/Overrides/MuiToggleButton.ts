import { type Components, type Theme } from "@mui/material";

export const MuiToggleButton: Components<Theme>["MuiToggleButton"] = {
  styleOverrides: {
    root: ({ theme }) => ({
      textTransform: 'none',
      letterSpacing: '0.01em',
      fontWeight: 500,
      padding: '4px 12px',
      color: theme.palette.text.secondary,
      '&:hover': {
        backgroundColor: theme.palette.action.hover,
      },
      '&.Mui-selected': {
        backgroundColor: theme.palette.background.paper,
        color: theme.palette.primary.main,
        boxShadow: `0 0 0 1px ${theme.palette.primary.main}`,
        zIndex: 1,
        transition: 'all 0.2s',
        '&:hover': {
          backgroundColor: theme.palette.background.paper,
        },
      },
    }),
  },
};

export default MuiToggleButton;
