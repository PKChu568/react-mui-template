import { type Components, type Theme } from "@mui/material";

export const MuiToggleButton: Components<Theme>["MuiToggleButton"] = {
  styleOverrides: {
    root: ({ theme }) => ({
      textTransform: 'none',
      letterSpacing: '0.01em',
      fontWeight: 500,
      padding: '4px 12px',
      color: theme.palette.text.secondary,
      '&.Mui-selected': {
        backgroundColor: theme.palette.common.white,
        color: theme.palette.text.primary,
        boxShadow: '0px 1px 3px rgba(0, 0, 0, 0.4)',
        transform: 'scale(1.2)',
        zIndex: 1,
        transition: 'all 0.2s',
        '&:hover': {
          backgroundColor: theme.palette.common.white,
        },
      },
      '&:hover': {
        backgroundColor: 'rgba(0, 0, 0, 0.04)',
      },
    }),
  },
};

export default MuiToggleButton;
