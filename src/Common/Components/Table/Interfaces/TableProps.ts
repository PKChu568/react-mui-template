import React from "react";
import { type IColumn } from "./ColumnProps";
import { type Order } from "./Order";
import { type SelectChangeEvent } from "@mui/material";
import type { IFilterAttribute } from "../../SearchFilter/Interfaces/IFilterAttribute";
import type { SelectedFilter } from "../../SelectedFilter";
import type { InitialPageProps } from "../../InitialPage/InitialPage";

// Import types that were in EnhancedTableProps
export interface SearchBarButton {
  label: string;
  icon?: React.ReactNode;
  disabled?: boolean;
  loading?: boolean;
  variant?: 'text' | 'outlined' | 'contained';
  color?: 'inherit' | 'primary' | 'secondary' | 'success' | 'error' | 'info' | 'warning' | 'contrasted';
  size?: 'small' | 'medium' | 'large';
  id?: string;
  permissions?: string | string[];
  requireAll?: boolean;
}

export interface SearchBarToggleProps {
  checked: boolean;
  onChange: () => void;
  labelLeft?: string;
  labelRight?: string;
  switchSx?: object;
}

export interface RowMenuItem<T = Record<string, unknown>> {
  id: string;
  label: string;
  icon?: React.ReactNode;
  color?: 'default' | 'primary' | 'secondary' | 'error' | 'info' | 'success' | 'warning';
  disabled?: (row: T) => boolean;
  hidden?: (row: T) => boolean;
  permissions?: string | string[];
  requireAll?: boolean;
}

export interface TableProps<T extends { id: string | number }> {
  // Base table props
  data: T[];
  columns: IColumn<T>[];
  width?: number;
  selected?: readonly T['id'][];
  order?: Order;
  orderBy?: keyof T;
  onHandleSelectAllClick?: (event: React.ChangeEvent<HTMLInputElement>) => void;
  onHandleRequestSort?: (
    event: React.MouseEvent<unknown>,
    property: keyof T
  ) => void;
  visibleRows?: T[];
  onTableRowClick?: (
    event: React.MouseEvent<HTMLTableRowElement, MouseEvent>,
    id: T['id']
  ) => void;
  menuRowId?: T['id'] | null;
  anchorEl?: null | HTMLElement;
  onHandleMenuOpen?: (
    event: React.MouseEvent<HTMLElement>,
    rowId: T['id']
  ) => void;
  onHandleMenuClose?: () => void;
  onHandleChangePage?: (
    event: React.MouseEvent<HTMLButtonElement, MouseEvent> | null,
    page: number
  ) => void;
  onHandleClick?: (
    event: React.MouseEvent<HTMLTableRowElement, MouseEvent>,
    id: T['id']
  ) => void;
  isHideActionMenu?: boolean;
  isHideCheckbox?: boolean;
  hideCheckboxRowIds?: Array<T['id']>;
  maxHeight?: string;

  // Enhanced table props (previously EnhancedTableProps)
  isLoading?: boolean;
  skeletonRowCount?: number;
  noDataMessage1?: string;
  noDataMessage2?: string;
  hideActionMenuRowIds?: Array<T['id']>;

  // Pagination props
  showPagination?: boolean;
  page?: number;
  totalPages?: number;
  rowsPerPage?: string;
  onChangeRowsPerPage?: (event: SelectChangeEvent) => void;
  onChangePage?: (event: React.ChangeEvent<unknown>, page: number) => void;

  // SearchFilter props
  anchorElFilter?: HTMLElement | null;
  onClickCloseFilter?: () => void;
  dynamicFilters?: IFilterAttribute[];
  onApplyFilters?: (selectedFilters: Record<number, number[]>) => void;
  selectedFilters?: SelectedFilter[];

  // SearchBarWithFilters props
  showSearchBarWithFilters?: boolean;
  showFilters?: boolean;
  searchTerm?: string;
  handleSearchChange?: (value: string) => void;
  handleClearSearch?: () => void;
  buttons?: SearchBarButton[];
  onButtonClick?: (id: string, event: React.MouseEvent<HTMLButtonElement>) => void;
  handleRemoveFilter?: (filter: SelectedFilter) => void;
  handleClearAllFilters?: () => void;
  searchPlaceholder?: string;

  // selectable columns and cell click
  selectableCols?: number[];
  onCellClick?: (selectedCol: number, rowId: T['id']) => void;

  // Row menu props
  rowMenuItems?: RowMenuItem<T>[];
  onRowMenuAction?: (actionId: string, row: T) => void;
  menuPaperProps?: {
    sx?: Record<string, unknown>;
  };
  toggleProps?: SearchBarToggleProps;
  searchBarTextRight?: string;
  initialPageProps?: InitialPageProps | null;
  emptyStateMessage?: string;
  emptyStateIcon?: React.ReactNode;
  tableSx?: object;
}
