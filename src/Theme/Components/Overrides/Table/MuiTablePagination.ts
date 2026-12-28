import { type Components, type Theme } from "@mui/material";

export const MuiTablePagination: Components<Theme>["MuiTablePagination"] = {
  styleOverrides: {
    toolbar: {
      "& .MuiIconButton-root": {
        padding: 8,
      },
    },
    select: {
      "&:focus": {
        backgroundColor: "transparent",
      },
    },
  },
};
