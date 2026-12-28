import React from "react";
import {
  Button,
  Checkbox,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Paper,
  Popper,
  Stack,
  Typography,
  useTheme,
} from "@mui/material";
import { SearchBar } from "../SearchBar";
import { useFilterPanelState } from "./useFilterPanelState";

export interface FilterPanelProps<T> {
  open: boolean;
  anchorEl: HTMLElement | null;
  id: string;
  onClose: () => void;
  filters: Array<{ id: number; title: string; filters: T[] }>;
  getLabel: (item: T) => string;
  onApply?: (checked: Record<number, number[]>) => void;
  onClear?: () => void;
  showSearch?: boolean;
  actionButtons?: React.ReactNode;
}

export function FilterPanel<T extends { id: number }>({
  open,
  anchorEl,
  id,
  onClose,
  filters,
  getLabel,
  onApply,
  onClear,
  showSearch = true,
  actionButtons,
}: Readonly<FilterPanelProps<T>>) {
  const theme = useTheme();
  const {
    selectedFilterType,
    checked,
    searchTerm,
    handleToggle,
    handleChecked,
    handleSearchChange,
    handleClearSearch,
  } = useFilterPanelState();

  const filteredItems = filters[selectedFilterType]?.filters.filter((item) =>
    !showSearch || !searchTerm
      ? true
      : getLabel(item).toLowerCase().includes(searchTerm.toLowerCase())
  ) ?? [];

  return (
    <Stack>
      <Popper id={id} open={open} anchorEl={anchorEl} placement="bottom-start" sx={{ zIndex: theme.zIndex.modal }}>
        <Stack component={Paper} width={500} direction={"row"} height={300}>
          <Stack width={200} sx={{ backgroundColor: theme.palette.primary.light, padding: 2 }}>
            <Typography color={theme.palette.grey[700]} variant="h5">Filter by</Typography>
            <List sx={{ width: "100%", maxWidth: 360, bgcolor: "transparent" }}>
              {filters.map((filter, index) => (
                <ListItem key={filter.id} disablePadding>
                  <ListItemButton
                    role={undefined}
                    dense
                    disableRipple
                    sx={{
                      borderRadius: "5px",
                      backgroundColor: selectedFilterType === index ? theme.palette.grey[50] : "transparent",
                    }}
                    onClick={handleToggle(index)}
                  >
                    <ListItemIcon>
                      <Checkbox
                        edge="start"
                        tabIndex={-1}
                        disableRipple
                        checked={(checked[filter.id] ?? []).length > 0}
                      />
                    </ListItemIcon>
                    <ListItemText id={`checkbox-list-label-${index}`} primary={filter.title} />
                  </ListItemButton>
                </ListItem>
              ))}
            </List>
          </Stack>
          <Stack width={300} p={2} direction={"column"} justifyContent={"space-between"}>
            <Stack>
              {showSearch && (
                <SearchBar
                  value={searchTerm}
                  onChange={handleSearchChange}
                  onClear={handleClearSearch}
                  placeholder="Type to search..."
                />
              )}
              <List sx={{ width: "100%", bgcolor: "transparent", mt: 2, overflow: "auto", maxHeight: 160 }}>
                {filteredItems.map((filter, index) => {
                  const labelId = `checkbox-list-label-${index}`;
                  const typeId = filters[selectedFilterType].id;
                  return (
                    <ListItem key={filter.id} disablePadding>
                      <ListItemButton
                        role={undefined}
                        dense
                        disableRipple
                        sx={{ borderRadius: "5px" }}
                        onClick={() => handleChecked(filter.id, typeId)}
                      >
                        <ListItemIcon>
                          <Checkbox
                            edge="start"
                            tabIndex={-1}
                            disableRipple
                            checked={(checked[typeId] ?? []).includes(filter.id)}
                            inputProps={{ "aria-labelledby": labelId }}
                          />
                        </ListItemIcon>
                        <ListItemText id={labelId} primary={getLabel(filter)} />
                      </ListItemButton>
                    </ListItem>
                  );
                })}
              </List>
            </Stack>
            <Stack direction={"row"} gap={2} justifyContent={"flex-end"}>
              {actionButtons || (
                <>
                  <Button variant="contained" onClick={() => onApply?.(checked)}>Apply</Button>
                  {onClear && <Button variant="outlined" onClick={onClear}>Clear</Button>}
                  <Button variant="outlined" onClick={onClose}>Close</Button>
                </>
              )}
            </Stack>
          </Stack>
        </Stack>
      </Popper>
    </Stack>
  );
}
