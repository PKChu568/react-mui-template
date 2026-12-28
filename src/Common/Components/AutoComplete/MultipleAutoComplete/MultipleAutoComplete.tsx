import React from 'react';
import {
    Autocomplete,
    TextField,
    Box,
    Typography,
    Skeleton,
} from '@mui/material';
import { KeyboardArrowDown } from '@mui/icons-material';

// Types
export interface AutoCompleteOption {
    id: string | number;
    label: string;
    value: string | number;
    disabled?: boolean;
}

export interface MultipleAutoCompleteProps {
    /** Array of options to display */
    options: AutoCompleteOption[];
    /** Current selected values */
    value?: AutoCompleteOption[];
    /** Callback when value changes */
    onChange?: (value: AutoCompleteOption[]) => void;
    /** Label for the input */
    label?: string;
    /** Placeholder text */
    placeholder?: string;
    /** Whether the field is required */
    required?: boolean;
    /** Whether the component is disabled */
    disabled?: boolean;
    /** Whether to show error state */
    error?: boolean;
    /** Helper text to display */
    helperText?: string;
    /** Size variant */
    size?: 'small' | 'medium';
    /** Whether the input is full width */
    fullWidth?: boolean;
    /** Loading state */
    loading?: boolean;
    /** Text to show when no options match */
    noOptionsText?: string;
    /** Whether to disable clearable */
    disableClearable?: boolean;
}

const MultipleAutoComplete: React.FC<MultipleAutoCompleteProps> = ({
    options = [],
    value = [],
    onChange,
    label,
    placeholder,
    required = false,
    disabled = false,
    error = false,
    helperText,
    size = 'small',
    fullWidth = true,
    loading = false,
    noOptionsText = 'No options',
    disableClearable = false,
}) => {
    return (
        <Box>
            {label && (
                <Typography variant="body2" sx={{ fontSize: 12, fontWeight: 500, color: "text.secondary", mb: 0.5 }}>
                    {label}<Typography component="span" sx={{ color: 'error.main' }}>{required ? ' *' : ''}</Typography>
                </Typography>
            )}
            {loading ? (
                <Skeleton
                    variant="rectangular"
                    height={size === 'small' ? 40 : 56}
                    sx={{ borderRadius: 1 }}
                />
            ) : (
                <Autocomplete<AutoCompleteOption, true>
                    multiple
                    options={options}
                    value={value}
                    onChange={(_event, newValue) => onChange?.(newValue)}
                    isOptionEqualToValue={(option, selectedValue) => option.id === selectedValue.id}
                    renderOption={(props, option) => (
                        <Box component="li" {...props} key={option.id}>
                            <Typography variant="body2">
                                {option.label}
                            </Typography>
                        </Box>
                    )}
                    disabled={disabled}
                    loading={loading}
                    popupIcon={<KeyboardArrowDown />}
                    noOptionsText={noOptionsText}
                    fullWidth={fullWidth}
                    // eslint-disable-next-line @typescript-eslint/no-explicit-any
                    disableClearable={disableClearable as any}
                    size={size}
                    renderInput={(params) => (
                        <TextField
                            {...params}
                            placeholder={placeholder}
                            required={required}
                            error={error}
                            helperText={helperText}
                            variant="outlined"
                            size={size}
                            fullWidth={fullWidth}
                        />
                    )}
                />
            )}
        </Box>
    );
};

export default MultipleAutoComplete;
