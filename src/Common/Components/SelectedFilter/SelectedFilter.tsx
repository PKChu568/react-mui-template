import { Chip, Stack, Typography, useTheme } from '@mui/material';
import React from 'react';

// Define the interface for a SelectedFilter.
export interface SelectedFilter {
  id: number;
  name: string;
  typeId: number;
  typeName: string;
  isChecked: boolean;
}

// Define the props for the FilterChips component.
interface FilterChipsProps {
  selectedFilters: SelectedFilter[];  // List of selected filters to display as chips.
  onRemove: (filter: SelectedFilter) => void;  // Callback to remove a filter.
  onClearAll?: () => void;  // Optional callback to clear all filters.
  maxChipsToDisplay?: number;  // Max number of chips to display before showing "+ more" (default: 5).
}

export const SelectedFilterChip: React.FC<FilterChipsProps> = ({
  selectedFilters,
  onRemove,
  onClearAll,
  maxChipsToDisplay = 5, // Default value for max chips to display is 5
}) => {
  const theme = useTheme();

  // If no selected filters are passed, return nothing.
  if (!selectedFilters.length) {
    return null;
  }

  // Group filters by typeName
  const groupedFilters: Record<string, SelectedFilter[]> = {};
  selectedFilters.forEach(filter => {
    if (!groupedFilters[filter.typeName]) {
      groupedFilters[filter.typeName] = [];
    }
    groupedFilters[filter.typeName].push(filter);
  });

  // Create chip data from grouped filters
  const chipData = Object.entries(groupedFilters).map(([typeName, filters]) => ({
    typeName,
    typeId: filters[0].typeId,
    names: filters.map(f => f.name),
    filters,
  }));

  // Get the filters to display (limited by maxChipsToDisplay).
  const displayedChips = chipData.slice(0, maxChipsToDisplay);
  const remainingCount = chipData.length - maxChipsToDisplay;

  return (
    <Stack direction="row" spacing={1} sx={{ p: 1, flexWrap: 'wrap', gap: 1 }} alignItems="center">
      {displayedChips.map((chip) => (
        <Chip
          key={`type-${chip.typeId}`} // Unique key for each chip
          label={chip.typeName} // Label with just the type name (e.g., "Input Nodes")
          onDelete={() => {
            // Remove all filters of this type when deleting the chip
            chip.filters.forEach(filter => onRemove(filter));
          }}
          size="small"
          sx={{
            backgroundColor: theme.palette.grey[100],// Chip background color
            color: theme.palette.grey[700],
            borderRadius:'6px',
            fontSize:12,
            '& .MuiChip-deleteIcon': {
              '&:hover': {
                color: theme.palette.grey[600], // Icon hover color
              },
            },
          }}
        />
      ))}

      {/* Display a chip for the remaining filters if any */}
      {remainingCount > 0 && (
        <Chip
          label={`+${remainingCount} more`} // Display remaining count
          size="small"
          sx={{
            backgroundColor: theme.palette.grey[100], // Chip background for more count
            color: theme.palette.grey[700], // Chip text color
          }}
        />
      )}

      {/* Clear all filters button */}
      {selectedFilters.length > 1 && (
        <Typography
          variant="body2"
          sx={{
            color: theme.palette.grey[700],
            fontSize:12, // Chip text color

            cursor: 'pointer',
            '&:hover': {
              color: theme.palette.grey[800],
            },
          }}
          onClick={onClearAll} // Callback to clear all filters
        >
          Clear all
        </Typography>
      )}
    </Stack>
  );
};