import {
  Box,
  Checkbox,
  TableCell,
  TableHead,
  TableRow,
  TableSortLabel,
  useTheme,
} from "@mui/material";
import { visuallyHidden } from "@mui/utils";
import { type IColumn, type Order } from "../../Interfaces";

interface EnhancedTableProps<T> {
  numSelected?: number;
  onRequestSort?: (event: React.MouseEvent<unknown>, property: keyof T) => void;
  onSelectAllClick?: (event: React.ChangeEvent<HTMLInputElement>) => void;
  order?: Order;
  orderBy?: string;
  rowCount: number;
  columns: IColumn<T>[];
  isHideCheckBox: boolean;
}

export function EnhancedTableHead<T>(props: Readonly<EnhancedTableProps<T>>) {
  const {
    onSelectAllClick,
    order,
    orderBy,
    numSelected,
    rowCount,
    onRequestSort,
    columns,
    isHideCheckBox,
  } = props;
  const theme = useTheme();
  const createSortHandler =
    (property: keyof T) => (event: React.MouseEvent<unknown>) => {
      onRequestSort?.(event, property);
    };

  return (
    <TableHead>
      <TableRow
        sx={{
          "& td, & th": {
            borderTop: `1px solid ${theme.palette.divider}`,
            borderBottom: `1px solid ${theme.palette.divider}`,
          },
          "& td:first-of-type, & th:first-of-type": {
            borderLeft: `1px solid ${theme.palette.divider}`,
            borderTopLeftRadius: "4px",
            borderBottomLeftRadius: "4px",
          },
          "& td:last-of-type, & th:last-of-type": {
            borderRight: `1px solid ${theme.palette.divider}`,
            borderTopRightRadius: "4px",
            borderBottomRightRadius: "4px",
          },
        }}
      >
        {columns.map((headCell, index) => {
          let content;

          if (headCell.sortable) {
            content = (
              <TableSortLabel
                active={orderBy === headCell.id}
                direction={orderBy === headCell.id ? order : "asc"}
                onClick={createSortHandler(headCell.id)}
                sx={{ color: 'grey.700', '&.Mui-active': { color: 'grey.700' } }}
              >
                {headCell.label}
                {orderBy === headCell.id ? (
                  <Box component="span" sx={visuallyHidden}>
                    {order === "desc"
                      ? "sorted descending"
                      : "sorted ascending"}
                  </Box>
                ) : null}
              </TableSortLabel>
            );
          } else {
            content = headCell.label;
          }

          return (
            <TableCell
              key={headCell.id as string}
              sortDirection={orderBy === headCell.id ? order : false}
              sx={{
                width: headCell.width,
                minWidth: headCell.minWidth,
                padding: "0px 10px",
                bgcolor: theme.palette.grey[100],
                whiteSpace: "nowrap",
              }}
            >
              {index === 0 ? (
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 1,
                    minWidth: 0,
                    py: isHideCheckBox ? 1 : 0,
                    px: isHideCheckBox ? 1 : 0,
                  }}
                >
                  {!isHideCheckBox && (
                    <Checkbox
                      color="primary"
                      checked={rowCount > 0 && numSelected === rowCount}
                      onChange={onSelectAllClick}
                      inputProps={{
                        "aria-label": "select all",
                      }}
                      sx={{ flexShrink: 0 }}
                    />
                  )}

                  <Box
                    sx={{
                      overflow: { xs: "visible", md: "hidden" },
                      textOverflow: { xs: "clip", md: "ellipsis" },
                      whiteSpace: "nowrap",
                      minWidth: 0,
                      flex: 1,
                    }}
                  >
                    {content}
                  </Box>
                </Box>
              ) : (
                content
              )}
            </TableCell>
          );
        })}
        <TableCell
          sx={{
            bgcolor: theme.palette.grey[100],
            borderColor: theme.palette.divider,
            width: 40
          }}
        ></TableCell>
      </TableRow>
    </TableHead >
  );
}
