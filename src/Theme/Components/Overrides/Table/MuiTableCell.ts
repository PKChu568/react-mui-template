import { type Components, type Theme } from "@mui/material";

export const MuiTableCell: Components<Theme>["MuiTableCell"] = {
  styleOverrides: {
    root: ({ theme }) => ({
      fontWeight: 400,
      borderColor: theme.palette.grey[200],
      borderBottom: "none",
      "&.MuiTableCell-paddingCheckbox": {
        color: theme.palette.grey[700],
      },
    }),
    head: ({ theme }) => ({
      fontWeight: 1000,
      paddingTop: 10,
      paddingBottom: 10,
      paddingLeft: 0,
      color: theme.palette.grey[700],
    }),
    body: () => ({
      paddingTop: 3,
      paddingBottom: 3,
      paddingLeft: 0,
    }),
  },
};
