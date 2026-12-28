import { type Components, type Theme } from "@mui/material";

export const MuiButton: Components<Theme>["MuiButton"] = {
  styleOverrides: {
    root: () => ({
      textTransform: 'none',
      letterSpacing: '0.01em',
      fontWeight: 600,
    }),
    contained: () => ({
      textTransform: 'none',
    }),
    outlined: () => ({
      textTransform: 'none',
    }),
    text: () => ({
      textTransform: 'none',
    }),
  },
  variants: [
    {
      props: { variant: 'contained', color: 'contrasted' },
      style: ({ theme }) => ({
        backgroundColor: theme.palette.buttons.contrasted.normal,
        color: theme.palette.buttons.contrasted.contrastText,
        '&:hover': {
          backgroundColor: theme.palette.buttons.contrasted.hover,
        },
        '&.Mui-disabled': {
          backgroundColor: theme.palette.action.disabledBackground,
          color: theme.palette.action.disabled,
        },
      }),
    },
    {
      props: { variant: 'outlined', color: 'secondary' },
      style: ({ theme }) => ({
        color: theme.palette.text.secondary,
        borderColor: theme.palette.divider,
        '&:hover': {
          borderColor: theme.palette.text.secondary,
          backgroundColor: theme.palette.action.hover,
        },
      }),
    },
  ],
};

export default MuiButton;
