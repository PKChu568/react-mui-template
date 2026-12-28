import { type Components, type Theme, alpha } from "@mui/material";

export const MuiTableRow: Components<Theme>["MuiTableRow"] = {
  styleOverrides: {
    root: ({ theme }) => ({
      transition: "background-color .2s",
      cursor: "pointer",
      position: "relative",

      backgroundColor: theme.palette.background.paper,
      "&.MuiTableRow-hover:hover": {
        backgroundColor: theme.palette.action.hover,
      },


      "&.MuiTableRow-root.Mui-selected": {
        backgroundColor: alpha(theme.palette.primary.main, 0.08),
        "&:hover": {
          backgroundColor: alpha(theme.palette.primary.main, 0.12),
        },
      },

      ".ellipsis ": {
        visibility: "visible",
      },
      "&.MuiTableRow-root.MuiTableRow-hover::after": {
        content: '""',
        position: "absolute",
        bottom: 0,
        left: "20px",
        right: "10px",
        height: "1px",
        backgroundColor: theme.palette.divider,
      },


    }),
  },
};
