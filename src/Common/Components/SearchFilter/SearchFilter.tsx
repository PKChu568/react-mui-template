import {
  Box,
  Checkbox,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  Menu,
  MenuItem,
  Typography,
  useTheme,
  Popover,
  alpha
} from "@mui/material";
import React, { useEffect, useState, useRef } from "react";
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import { type SelectedFilter } from "../SelectedFilter";
import type { IFilterAttribute } from "./Interfaces/IFilterAttribute";

export interface SearchFilterProps {
  id: string;
  open: boolean;
  anchorEl: HTMLElement | null;
  onClose: () => void;
  filters: IFilterAttribute[];
  onApply?: (selectedFilters: Record<number, number[]>) => void;
  activeFilters?: SelectedFilter[];
}

export const SearchFilter: React.FC<SearchFilterProps> = ({
  open,
  anchorEl,
  id,
  onClose,
  activeFilters = [],
  filters = [],
  onApply,
}) => {
  const theme = useTheme();
  // We use immediate state for rendering, but we also sync back to parent via onApply immediately.
  const [checked, setChecked] = useState<Record<number, number[]>>({});

  // State for the submenu
  const [hoveredCategory, setHoveredCategory] = useState<number | null>(null);
  const [subMenuAnchor, setSubMenuAnchor] = useState<HTMLElement | null>(null);

  // To handle hover delays/stability
  const hoverTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Reset the submenu/hover state whenever the menu is closed (it can be closed
  // externally by the parent setting `open=false`, which does not fire onClose).
  // A lingering `hoveredCategory` leaves a `selected` MenuItem behind, which made
  // the dropdown reopen in a shifted position.
  useEffect(() => {
    if (!open) {
      if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current);
      setHoveredCategory(null);
      setSubMenuAnchor(null);
    }
  }, [open]);

  // Sync props to state
  useEffect(() => {
    if (open) {
      const newChecked: Record<number, number[]> = {};
      activeFilters.forEach((filter) => {
        if (!newChecked[filter.typeId]) {
          newChecked[filter.typeId] = [];
        }
        if (!newChecked[filter.typeId].includes(filter.id)) {
          newChecked[filter.typeId] = [...newChecked[filter.typeId], filter.id];
        }
      });
      setChecked(newChecked);
    }
  }, [open, activeFilters]);

  const handleClose = () => {
    handleCloseSubMenu();
    onClose();
  };

  const handleCloseSubMenu = () => {
    if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current);
    setHoveredCategory(null);
    setSubMenuAnchor(null);
  };

  const notifyChange = (newChecked: Record<number, number[]>) => {
    if (onApply) {
      onApply(newChecked);
    }
  };

  const handleToggleFilter = (filterId: number, typeId: number) => {
    const prevChecked = { ...checked };
    const currentFilters = prevChecked[typeId] || [];
    const isChecked = currentFilters.includes(filterId);

    let newFilters: number[];
    if (isChecked) {
      newFilters = currentFilters.filter(id => id !== filterId);
    } else {
      newFilters = [...currentFilters, filterId];
    }

    prevChecked[typeId] = newFilters;
    setChecked(prevChecked);
    notifyChange(prevChecked);
  };

  const isFilterChecked = (filterId: number, filterTypeId: number) => {
    const filterIds = checked[filterTypeId] ?? [];
    return filterIds.includes(filterId);
  };

  // Hover handlers
  const handleCategoryMouseEnter = (event: React.MouseEvent<HTMLElement>, categoryId: number) => {
    if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current);
    setHoveredCategory(categoryId);
    setSubMenuAnchor(event.currentTarget);
  };

  const handleMenuMouseLeave = () => {
    hoverTimeoutRef.current = setTimeout(() => {
      handleCloseSubMenu();
    }, 100);
  };

  const handleMenuMouseEnter = () => {
    if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current);
  }

  // Find active category data
  const activeCategoryData = filters.find(f => f.attributeId === hoveredCategory);

  if (!filters || filters.length === 0) return null;

  return (
    <>
      {/* Root Menu */}
      <Menu
        id={id}
        variant="menu"
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: 'right',
        }}
        transformOrigin={{
          vertical: 'top',
          horizontal: 'right',
        }}
        sx={{
          zIndex: theme.zIndex.modal,
          '& .MuiPaper-root': {
            width: 150,
            boxShadow: theme.shadows[3],
            borderRadius: 1,
            mt: 1,
          },
          '& .MuiList-root': {
            padding: '8px 0',
          }
        }}
        MenuListProps={{
          onMouseLeave: handleMenuMouseLeave,
          onMouseEnter: handleMenuMouseEnter
        }}
      >
        {filters.map((filter) => (
          <MenuItem
            key={filter.attributeId}
            onMouseEnter={(e) => handleCategoryMouseEnter(e, filter.attributeId)}
            selected={hoveredCategory === filter.attributeId}
            sx={{
              justifyContent: 'space-between',
              fontSize: '12px',
              fontFamily: 'Inter',
              fontWeight: 400,
              color: 'text.primary',
              py: 1,
              '&.Mui-selected': {
                backgroundColor: 'action.hover'
              }
            }}
          >
            {filter.attributeType}
            <ChevronRightIcon fontSize="small" sx={{ color: 'text.secondary', ml: 1 }} />
          </MenuItem>
        ))}
      </Menu>

      {/* Sub Menu Popover */}
      {/* We use Popover here to allow complex content (checkboxes) and precise positioning to the side */}
      <Popover
        open={Boolean(subMenuAnchor)}
        anchorEl={subMenuAnchor}
        anchorOrigin={{
          vertical: 'top',
          horizontal: 'right',
        }}
        transformOrigin={{
          vertical: 'top',
          horizontal: 'left',
        }}
        sx={{
          pointerEvents: 'none', // Allow mouse to pass through wrapper to content
        }}
        PaperProps={{
          sx: {
            marginLeft: '5px', // Slight overlap or spacing adjustments
            width: 150,
            maxHeight: 300,
            pointerEvents: 'auto', // Re-enable pointer events for the popover content
            boxShadow: theme.shadows[3],
            borderRadius: 1,
            overflowY: 'auto'
          },
          onMouseEnter: handleMenuMouseEnter,
          onMouseLeave: handleMenuMouseLeave
        }}
        disableRestoreFocus
      >
        <List sx={{ p: 0.5 }}>
          {activeCategoryData?.attributeValues?.map((val) => {
            const isChecked = isFilterChecked(val.id ?? 0, activeCategoryData.attributeId);
            return (
              <ListItem
                key={val.id}
                disablePadding
                sx={{ mb: 0.5 }}
              >
                <ListItemButton
                  onClick={() => handleToggleFilter(val.id ?? 0, activeCategoryData.attributeId)}
                  sx={{
                    borderRadius: 1,
                    py: 0.75,
                    backgroundColor: isChecked ? alpha(theme.palette.primary.main, 0.1) : 'transparent',
                    '&:hover': {
                      backgroundColor: isChecked ? alpha(theme.palette.primary.main, 0.16) : 'action.hover',
                    }
                  }}
                >
                  <ListItemIcon sx={{ minWidth: 32 }}>
                    <Checkbox
                      size="small"
                      checked={isChecked}
                      sx={{
                        padding: 0,
                        color: 'text.secondary',
                        '&.Mui-checked': {
                          color: 'primary.main',
                        }
                      }}
                    />
                  </ListItemIcon>
                  <Typography
                    variant="body2"
                    color="text.primary"
                    sx={{
                      fontSize: '12px',
                      fontWeight: 400
                    }}
                  >
                    {val.label}
                  </Typography>
                </ListItemButton>
              </ListItem>
            )
          })}
          {(!activeCategoryData?.attributeValues || activeCategoryData.attributeValues.length === 0) && (
            <Box p={2}>
              <Typography
                variant="caption"
                color="text.secondary"
                sx={{
                  fontSize: '12px',
                  fontFamily: 'Inter',
                  fontWeight: 400
                }}
              >
                No options
              </Typography>
            </Box>
          )}
        </List>
      </Popover>
    </>
  );
};
