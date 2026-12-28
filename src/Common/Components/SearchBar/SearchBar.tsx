import React, { useState, useMemo, useEffect } from "react";
import debounce from 'lodash.debounce';
import { IconButton, InputAdornment, TextField, useTheme } from "@mui/material";
import type { SxProps, Theme } from "@mui/material/styles";
import SearchIcon from '@mui/icons-material/Search';
import CloseIcon from '@mui/icons-material/Close';

interface ISearchBar {
  value?: string;
  onChange: (value: string) => void;
  placeholder?: string;
  onClear?: () => void;
  sx?: SxProps<Theme>;
}

export const SearchBar: React.FC<ISearchBar> = ({
  value = "",
  onChange,
  placeholder = "Search...",
  onClear,
  sx,
}) => {
  const theme = useTheme();
  const [inputValue, setInputValue] = useState(value);
  // Use lodash.debounce for stable debounce handling
  const debouncedOnChange = useMemo(() => debounce((val: string) => {
    onChange(val);
  }, 300), [onChange]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    setInputValue(newValue);
    debouncedOnChange(newValue);
  };

  useEffect(() => {
    return () => {
      debouncedOnChange.cancel?.();
    };
  }, [debouncedOnChange]);

  const handleClear = () => {
    setInputValue("");
    onChange("");
    if (onClear) {
      onClear();
    }
  };

  return (
    <TextField
      id="search-field"
      value={inputValue || ""}
      onChange={handleInputChange}
      placeholder={placeholder}
      variant="outlined"
      size="small"
      sx={{
        '& .MuiInputBase-root': {
          height: 36,
        },
        '& .MuiInputBase-input::placeholder': {
          color: theme.palette.text.secondary,
          opacity: 1,
        },
        ...sx,
      }}
      slotProps={{
        input: {
          startAdornment: (
            <InputAdornment position="start">
              <SearchIcon sx={{ width: 20, height: 20, color: theme.palette.text.secondary }} />
            </InputAdornment>
          ),
          endAdornment: (
            <InputAdornment position="end">
              <IconButton
                aria-label="Clear search"
                onClick={handleClear}
                size="small"
                sx={{
                  visibility: inputValue ? "visible" : "hidden",
                }}
              >
                <CloseIcon sx={{ width: 16, height: 16 }} />
              </IconButton>
            </InputAdornment>
          ),
        },
      }}
    />
  );
};