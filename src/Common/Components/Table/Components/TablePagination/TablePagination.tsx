import {
  FormControl,
  MenuItem,
  Pagination,
  type PaginationProps,
  Select,
  type SelectChangeEvent,
  Stack,
  type SxProps,
  type Theme,
  Typography,
} from "@mui/material";
import React from "react";

interface TablePaginationProps extends PaginationProps {
  count: number;
  onHandleChangeRowsPerPage: (event: SelectChangeEvent) => void;
  rowsPerPage: string;
  sx?: SxProps<Theme>;
  py?: number;
  pt?: number;
}

export const TablePagination: React.FC<TablePaginationProps> = ({
  count,
  onHandleChangeRowsPerPage,
  rowsPerPage,
  sx,
  py = 1,
  pt = 3,
  ...rest
}) => {
  const MENU_ITEMS = [5, 10, 15, 20, 25, 50];

  return (
    <Stack
      direction={"row"}
      gap={1.5}
      alignItems={"center"}
      justifyContent={"space-between"}
      px={1.5}
      py={py}
      pt={pt}
      sx={{
        minHeight: 'auto',
        bgcolor: 'background.paper',
        ...sx,
      }}
    >
      <Stack direction={"row"} gap={1} alignItems={"center"}>
        <Typography
          variant="caption"
          sx={{
            fontSize: '0.875rem',
            color: 'text.secondary',
            whiteSpace: 'nowrap'
          }}
        >
          Line per page
        </Typography>
        <FormControl size="small" sx={{ minWidth: 60 }}>
          <Select
            size="small"
            value={rowsPerPage}
            onChange={onHandleChangeRowsPerPage}
            sx={{
              fontSize: '0.875rem',
              '& .MuiSelect-select': {
                py: 0.5,
                px: 1,
                minHeight: 'auto',
              },
              '& .MuiOutlinedInput-notchedOutline': {
                borderColor: 'divider',
              },
              '&:hover .MuiOutlinedInput-notchedOutline': {
                borderColor: 'primary.main',
              },
              '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                borderWidth: '1px',
              }
            }}
          >
            {MENU_ITEMS.map((item) => (
              <MenuItem
                key={item}
                value={item}
                sx={{
                  fontSize: '0.875rem',
                  minHeight: 'auto',
                  py: 0.5
                }}
              >
                {item}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </Stack>

      <Pagination
        {...rest}
        count={count}
        color="standard"
        variant="text"
        shape="rounded"
        size="small"
        sx={{
          flexShrink: 0,
          '& .MuiPaginationItem-root': {
            minWidth: '28px',
            height: '28px',
            fontSize: '0.875rem',
            margin: '0 1px',
            color: 'text.secondary',
            '&:focus': {
              outline: 'none',
              boxShadow: 'none',
            },
            '&.Mui-focusVisible': {
              outline: 'none',
              boxShadow: 'none',
            },
            '&.Mui-selected': {
              backgroundColor: 'transparent',
              border: '1px solid',
              borderColor: 'divider',
              color: 'text.primary',
              fontWeight: 600,
              '&:hover': {
                backgroundColor: 'action.hover',
              }
            }
          },
          '& .MuiPaginationItem-ellipsis': {
            fontSize: '0.875rem',
          }
        }}
      />
    </Stack>
  );
};