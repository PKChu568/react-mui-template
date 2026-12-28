import { Grid } from "@mui/material";
import { type IColumn } from "../../Interfaces";
import OpenInNewIcon from '@mui/icons-material/OpenInNew';
import { TruncatedText } from "@/Common/Components/TruncatedText";
import { StatusBadge } from "@/Common/Components/StatusBadge";

export const createTextColumn = <T extends { id: number }>(
  id: keyof T,
  label: string,
  width: number,
  options?: { sortable?: boolean; render?: (value: unknown) => React.ReactNode; showAppIcon?: boolean }
): IColumn<T> => ({
  id,
  label,
  sortable: options?.sortable ?? false,
  width,
  render: (value) => {
    const displayValue = options?.render ? options.render(value) : value;
    let textToDisplay: string;
    if (typeof displayValue === "string" || typeof displayValue === "number") {
      textToDisplay = displayValue === "" || displayValue == null ? "-" : String(displayValue);
    } else {
      textToDisplay = "-";
    }
    return (
      <Grid container>
        <Grid
          size={12}
          sx={{
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "nowrap",
            minWidth: 0,
            flex: 1,
            display: 'flex',
            alignItems: 'center',
            gap: 1,
          }}
        >
          <TruncatedText
            text={textToDisplay}
          />
          {options?.showAppIcon && (
            <OpenInNewIcon sx={{ width: 14, height: 14, opacity: 0.6 }} />
          )}
        </Grid>
      </Grid>
    );
  },
});

export const createStatusColumn = <T extends { id: number }>(
  id: keyof T,
  label: string,
  width: number,
  options?: { sortable?: boolean; render?: (value: unknown) => React.ReactNode }
): IColumn<T> => ({
  id,
  label,
  sortable: options?.sortable ?? true,
  width,
  render: (value) => {
    const displayValue = options?.render ? options.render(value) : value;
    return <StatusBadge status={String(displayValue)} />;
  },
});

// Create a fully custom column with access to value and row
export const createCustomColumn = <T extends { id: number }>(
  id: keyof T | string,
  label: string,
  width: number,
  render: (value: unknown, row: T) => React.ReactNode,
  options?: { sortable?: boolean }
): IColumn<T> => ({
  id: id as keyof T,
  label,
  sortable: options?.sortable ?? false,
  width,
  // The table implementation must call render(value, row) for custom columns
  render: (value: unknown, row?: T) => render(value, row as T),
});
