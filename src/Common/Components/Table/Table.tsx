import {
  IconButton,
  Table as MuiTable,
  Stack,
  Typography,
  useTheme,
  Menu,
  MenuItem,
  alpha,
} from "@mui/material";
import Box from "@mui/material/Box";
import Checkbox from "@mui/material/Checkbox";
import Paper from "@mui/material/Paper";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableRow from "@mui/material/TableRow";
import MoreVertIcon from '@mui/icons-material/MoreVert';
import * as React from "react";
import { CommonSkeleton } from "../Skeletons/CommonSkeleton";
import { EnhancedTableHead, TablePagination } from "./Components";
import { type TableProps } from "./Interfaces";
import SearchBarWithFilters from "../SearchBar/SearchBarWithFilters";
import { InitialPage } from "../InitialPage/InitialPage";
import { TruncatedText } from "../TruncatedText";
import { MdBlockFlipped } from "react-icons/md";

export const Table = <T extends { id: string | number },>(props: TableProps<T>) => {
  const {
    // Table data and columns
    columns,
    data,

    // Sorting and selection
    order,
    orderBy,
    selected,
    onHandleRequestSort,
    onHandleSelectAllClick,
    onHandleClick,

    // Action menu
    menuRowId,
    onHandleMenuOpen,
    isHideActionMenu = false,
    hideActionMenuRowIds = [],
    rowMenuItems = [],
    onRowMenuAction,
    menuPaperProps,

    // Checkbox/row selection
    isHideCheckbox = false,
    hideCheckboxRowIds = [],

    // Table appearance
    maxHeight,
    isLoading = false,
    skeletonRowCount = 5,
    noDataMessage1 = "No matches found",
    noDataMessage2 = " Try adjusting your search or adding new data",

    // Pagination
    showPagination = false,
    page = 1,
    totalPages = 0,
    rowsPerPage = "5",
    onChangeRowsPerPage,
    onChangePage,

    // Search/filter bar
    showSearchBarWithFilters = false,
    showFilters = true,
    searchTerm = "",
    handleSearchChange,
    handleClearSearch,
    buttons = [],
    onButtonClick,
    searchPlaceholder = "Search...",
    toggleProps,
    searchBarTextRight,

    // SearchFilter (advanced filters)
    dynamicFilters = [],
    onApplyFilters,
    selectedFilters = [],
    handleRemoveFilter,
    handleClearAllFilters,

    // Cell/column selection
    selectableCols,
    onCellClick,
    // Initial page props for empty states
    initialPageProps = null,
    emptyStateMessage,
    emptyStateIcon,
    tableSx,
    width,
  } = props;
  const theme = useTheme();

  // Internal menu state
  const [internalMenuRowId, setInternalMenuRowId] = React.useState<T['id'] | null>(null);
  const [internalAnchorEl, setInternalAnchorEl] = React.useState<HTMLElement | null>(null);
  const [currentMenuRow, setCurrentMenuRow] = React.useState<T | null>(null);

  // Use internal menu state if menu props are provided, otherwise use external
  const activeMenuRowId = rowMenuItems.length > 0 ? internalMenuRowId : menuRowId;
  const activeAnchorEl = rowMenuItems.length > 0 ? internalAnchorEl : null;

  // Internal menu handlers
  const handleInternalMenuOpen = (event: React.MouseEvent<HTMLElement>, rowId: T['id']) => {
    if (rowMenuItems.length > 0) {
      const row = data.find(r => r.id === rowId);
      setInternalAnchorEl(event.currentTarget);
      setInternalMenuRowId(rowId);
      setCurrentMenuRow(row ?? null);
    } else if (onHandleMenuOpen) {
      onHandleMenuOpen(event, rowId);
    }
  };

  const handleInternalMenuClose = () => {
    if (rowMenuItems.length > 0) {
      setInternalAnchorEl(null);
      // Don't reset these immediately to prevent hidden items from showing
      setTimeout(() => {
        setInternalMenuRowId(null);
        setCurrentMenuRow(null);
      }, 150); // Small delay to let menu animation complete
    }
  };

  const handleMenuItemClick = (actionId: string) => {
    if (internalMenuRowId && onRowMenuAction && currentMenuRow) {
      onRowMenuAction(actionId, currentMenuRow);
    }
    handleInternalMenuClose();
  };

  // Use a stable key array for skeleton rows
  const skeletonRowKeys = React.useMemo(
    () => Array.from({ length: skeletonRowCount }, (_, i) => `skeleton-row-${i + 1}`),
    [skeletonRowCount]
  );

  // Function to render skeleton rows
  const renderSkeletonRows = () => {
    return skeletonRowKeys.map((key) => (
      <TableRow key={key}>
        {columns.map((column, colIndex) => (
          <TableCell
            key={`skeleton-cell-${String(column.id)}-${colIndex}`}
            sx={{
              whiteSpace: "nowrap",
              overflow: { xs: "visible", md: "hidden" },
              textOverflow: { xs: "clip", md: "ellipsis" },
              maxWidth: { xs: "none", md: column.width },
              minWidth: column.minWidth,
              width: column.width,
              padding: "8px 16px", // Match content cell padding
            }}
          >
            {colIndex === 0 ? (
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 1,
                  minWidth: 0,
                  px: 0, // Remove extra padding for skeleton cells too
                }}
              >
                <CommonSkeleton height={35} width={'100%'} />
              </Box>
            ) : (
              <CommonSkeleton height={35} />
            )}
          </TableCell>
        ))}
        {!isHideActionMenu && (
          <TableCell align="right">
            <CommonSkeleton variant='rectangular' width={18} height={18} />
          </TableCell>
        )}
      </TableRow>
    ));
  };

  // Calculate number of selected rows on the current page
  // Exclude rows with hidden checkboxes from the count
  const selectableRows = data?.filter(row => !hideCheckboxRowIds.includes(row.id)) || [];
  const currentPageSelectedCount = selectableRows.filter(row => selected?.includes(row.id)).length || 0;
  const currentPageRowCount = selectableRows.length || 0;

  // If a search term, filter, or date range is active, don't show the full empty state.
  const hasActiveQuery = Boolean(
    (searchTerm && searchTerm.toString().trim() !== "") ||
    (selectedFilters && selectedFilters.length > 0)
  );

  // Whether table has no data to display (and is not loading) and no active query
  const isEmpty = !isLoading && (data?.length ?? 0) === 0 && !hasActiveQuery;

  // Extract the table body rendering logic into a variable to avoid nested ternary
  let tableBodyContent: React.ReactNode;
  if (isLoading) {
    tableBodyContent = <TableBody>{renderSkeletonRows()}</TableBody>;
  } else if (data?.length === 0) {
    // Show initial page only if no active query and initialPageProps provided
    if (initialPageProps && !hasActiveQuery && !isLoading) {
      tableBodyContent = (
        <TableBody>
          <TableRow>
            <TableCell
              colSpan={columns.length + (isHideActionMenu ? 0 : 1)}
              align="center"
              sx={{ py: 3, height: '100%', border: "none" }}
            >
              <InitialPage {...initialPageProps} />
            </TableCell>
          </TableRow>
        </TableBody>
      );
    } else if (hasActiveQuery) { // Show no results found when there's an active query
      tableBodyContent = (
        <TableBody>
          <TableRow>
            <TableCell
              colSpan={columns.length + (isHideActionMenu ? 0 : 1)}
              align="center"
              sx={{ py: 3, height: '100%', border: "none", cursor: 'default' }}
            >
              <Stack
                direction={"column"}
                justifyContent={"center"}
                alignItems={"center"}
                sx={{ height: '100%' }}
              >
                <MdBlockFlipped style={{ color: theme.palette.grey[500], fontSize: 60 }} />
                <Typography
                  variant="subtitle1"
                  color={theme.palette.grey[500]}
                  mt={2}
                  mb={0.5}
                  fontWeight={600}
                >
                  {noDataMessage1}
                </Typography>
                <Typography
                  variant="body2"
                  color={theme.palette.grey[500]}
                >
                  {noDataMessage2}
                </Typography>
              </Stack>
            </TableCell>
          </TableRow>
        </TableBody>
      );
    } else if (emptyStateMessage || emptyStateIcon) { // Show custom empty state when provided
      tableBodyContent = (
        <TableBody>
          <TableRow >
            <TableCell
              colSpan={columns.length + (isHideActionMenu ? 0 : 1)}
              align="center"
              sx={{ py: 3, height: '100%', border: "none", cursor: 'default', borderBottom: 'none' }}
            >
              <Stack
                direction={"column"}
                justifyContent={"center"}
                alignItems={"center"}
                sx={{ height: '100%' }}
              >
                {emptyStateIcon}
                {emptyStateMessage && (
                  <Typography
                    variant="subtitle1"
                    color={theme.palette.grey[500]}
                    mt={2}
                    fontWeight={600}
                  >
                    {emptyStateMessage}
                  </Typography>
                )}
              </Stack>
            </TableCell>
          </TableRow>
        </TableBody>
      );
    } else {
      // Show empty table body when no data and no active query
      tableBodyContent = <TableBody />;
    }
  } else {
    tableBodyContent = (
      <TableBody>
        {data.map((row, index) => {
          const isItemSelected = selected?.includes(row.id);
          const labelId = `enhanced-table-checkbox-${index}`;

          return (
            <TableRow
              hover
              aria-checked={isItemSelected}
              tabIndex={-1}
              key={row.id as React.Key}
              selected={isHideCheckbox ? false : isItemSelected}
              sx={{ cursor: "default", height: 53 }}
              className={`MuiTableRow-root ${activeMenuRowId === row.id ? "menu-open" : ""
                }`}
            >
              {columns.map((column, colIndex) => (
                <TableCell
                  key={String(column.id)}
                  data-col={column.id}
                  sx={{
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    maxWidth: column.width,
                    minWidth: column.minWidth,
                    width: column.width,
                    padding: "5px 10px",
                  }}
                >
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 1,
                      minWidth: 0,
                    }}
                  >
                    {(!isHideCheckbox && colIndex === 0 && !hideCheckboxRowIds.includes(row.id)) ? (
                      <Checkbox
                        className="row-checkbox"
                        size="small"
                        onChange={(event) => {
                          event.stopPropagation();
                          onHandleClick?.(
                            event as unknown as React.MouseEvent<HTMLTableRowElement>,
                            row.id
                          );
                        }}
                        color="primary"
                        checked={isItemSelected}
                        inputProps={{
                          "aria-labelledby": labelId,
                        }}
                        sx={{ flexShrink: 0 }}
                      />
                    ) : colIndex === 0 && !isHideCheckbox && (<Box sx={{ width: 39, flexShrink: 0 }} />)}

                    <Box
                      sx={{
                        display: 'block',
                        width: '100%',
                        overflow: "hidden",
                      }}
                    >
                      {(() => {
                        let cellContent: React.ReactNode;
                        const cellTextSx = {
                          // `display: block` + `width: 100%` are required so TruncatedText
                          // (a <span>) reports a real clientWidth/scrollWidth — inline elements
                          // report 0, which prevented truncation (and the hover tooltip) from
                          // ever being detected. Truncate on every breakpoint (incl. mobile)
                          // so long values fall back to the hover tooltip.
                          display: "block",
                          width: "100%",
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                        };

                        if (column.render) {
                          cellContent = column.render(row[column.id]);
                        } else if (React.isValidElement(row[column.id])) {
                          cellContent = row[column.id] as React.ReactNode;
                        } else {
                          cellContent = <TruncatedText text={String(row[column.id] ?? '')} fontSize="0.875rem" sx={cellTextSx} />;
                        }
                        if (typeof cellContent === 'string' || typeof cellContent === 'number') {
                          cellContent = <TruncatedText text={String(cellContent)} fontSize="0.875rem" sx={cellTextSx} />;
                        }

                        return (
                          <Box
                            onClick={(e: React.MouseEvent) => {
                              e.stopPropagation();
                              if (onCellClick && selectableCols?.includes(colIndex)) {
                                onCellClick(colIndex, row.id);
                              }
                            }}
                            sx={{
                              cursor: selectableCols?.includes(colIndex) ? 'pointer' : 'default',
                              display: 'block',
                              width: '100%',
                            }}
                          >
                            {cellContent}
                          </Box>
                        );
                      })()}
                    </Box>
                  </Box>
                </TableCell>
              ))}
              {(!isHideActionMenu && !hideActionMenuRowIds.includes(row.id)) ? (
                <TableCell
                  align="right"
                  className="action-menu-cell"
                  onClick={(e) => e.stopPropagation()}
                  sx={{
                    padding: "4px 10px",
                  }}
                >
                  <IconButton
                    sx={{
                      ":hover": {
                        backgroundColor: theme.palette.action.hover,
                      },
                      backgroundColor:
                        activeMenuRowId === row.id
                          ? theme.palette.action.hover
                          : "",
                      padding: "4px",
                    }}
                    className="ellipsis"
                    aria-label="more actions"
                    onClick={(event) => {
                      event.stopPropagation();
                      handleInternalMenuOpen(event, row.id);
                    }}
                  >
                    <MoreVertIcon sx={{ width: 15, height: 15 }} />
                  </IconButton>
                </TableCell>
              ) : (
                <TableCell
                  align="right"
                  className="action-menu-cell"
                  onClick={(e) => e.stopPropagation()}
                  sx={{
                    padding: "4px 10px",
                  }}
                >
                  <></>
                </TableCell>
              )}
            </TableRow>
          );
        })}
      </TableBody>
    );
  }

  return (
    <Box
      sx={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        bgcolor: 'background.paper',
        borderRadius: 3,
        border: '1px solid',
        borderColor: 'divider',
        padding: 2,
        ...tableSx,
      }}
    >
      {showSearchBarWithFilters && !isEmpty && (
        <SearchBarWithFilters
          show={showSearchBarWithFilters}
          showFilters={showFilters}
          searchTerm={searchTerm}
          handleSearchChange={handleSearchChange || (() => { })}
          handleClearSearch={handleClearSearch || (() => { })}
          buttons={buttons}
          onButtonClick={onButtonClick}
          dynamicFilters={dynamicFilters}
          handleApplyFilters={onApplyFilters}
          selectedFilters={selectedFilters}
          handleRemoveFilter={handleRemoveFilter}
          handleClearAllFilters={handleClearAllFilters}
          searchPlaceholder={searchPlaceholder}
          toggleProps={toggleProps}
          rightText={searchBarTextRight}
        />
      )}
      <Paper sx={{ width: "100%", display: 'flex', flexDirection: 'column', flex: 1, minHeight: 0 }} elevation={0}>
        <TableContainer sx={{
          maxHeight: maxHeight,
          flex: 1,
          minHeight: 0,
          overflowX: 'auto',
          overflowY: 'auto',
          // Custom scrollbar styling
          '&::-webkit-scrollbar': {
            height: 8,
            width: 8,
            backgroundColor: theme.palette.background.default,
            borderRadius: 4,
          },
          '&::-webkit-scrollbar-thumb': {
            backgroundColor: theme.palette.divider,
            borderRadius: 4,
          },
          '&::-webkit-scrollbar-thumb:hover': {
            backgroundColor: theme.palette.grey[400],
          },
          scrollbarColor: `${theme.palette.divider} ${theme.palette.background.default}`,
          scrollbarWidth: 'thin',
        }}>
          <MuiTable
            aria-labelledby="tableTitle"
            size="small"
            stickyHeader
            sx={{
              // Fixed layout on every breakpoint so column widths / maxWidth are
              // honoured and cells truncate (with a hover tooltip) instead of the
              // table expanding to fit content on mobile.
              tableLayout: 'fixed',
              height: (!isLoading && (data?.length ?? 0) === 0) ? '100%' : 'auto',
              minWidth: width ?? 650,
            }}
          >
            {!isEmpty && (
              <EnhancedTableHead
                numSelected={currentPageSelectedCount}
                order={order}
                orderBy={orderBy as string}
                onSelectAllClick={onHandleSelectAllClick}
                onRequestSort={onHandleRequestSort}
                rowCount={currentPageRowCount}
                columns={columns}
                isHideCheckBox={isHideCheckbox}
              />
            )}
            {tableBodyContent}
          </MuiTable>
        </TableContainer>

        {showPagination && (data?.length ?? 0) > 0 && (
          <TablePagination
            page={page}
            count={totalPages}
            rowsPerPage={rowsPerPage}
            onHandleChangeRowsPerPage={onChangeRowsPerPage || (() => { })}
            onChange={onChangePage}
          />
        )}
      </Paper>

      {/* Internal Row Context Menu */}
      {rowMenuItems.length > 0 && (
        <Menu
          anchorEl={activeAnchorEl}
          open={Boolean(activeAnchorEl)}
          onClose={handleInternalMenuClose}
          PaperProps={{
            sx: {
              padding: "4px",
              ...menuPaperProps?.sx,
            }
          }}
        >
          {rowMenuItems.map((menuItem) => {
            const isDisabled = currentMenuRow && menuItem.disabled ? menuItem.disabled(currentMenuRow) : false;
            const isHidden = currentMenuRow && menuItem.hidden ? menuItem.hidden(currentMenuRow) : false;

            if (isHidden) return null;

            return (
              <MenuItem
                key={menuItem.id}
                disabled={isDisabled}
                onClick={() => handleMenuItemClick(menuItem.id)}
                dense
                sx={menuItem.color && menuItem.color !== 'default' ? {
                  color: alpha(theme.palette[menuItem.color].main, 0.8),
                  '&:hover': {
                    backgroundColor: alpha(theme.palette[menuItem.color].main, 0.08),
                  },
                  '& .MuiSvgIcon-root': {
                    color: alpha(theme.palette[menuItem.color].main, 0.7),
                  },
                } : undefined}
              >
                {menuItem.label}
              </MenuItem>
            );
          })}
        </Menu>
      )}
    </Box>
  );
};