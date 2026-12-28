import React, { useId } from 'react';
import {
    Box,
    TextField,
    Typography,
    Select,
    MenuItem,
    InputAdornment,
} from '@mui/material';
import { KeyboardArrowDown } from '@mui/icons-material';
import { getCountries, getCountryCallingCode } from 'react-phone-number-input/input';
import type { Country } from 'react-phone-number-input';
import type { E164Number } from 'libphonenumber-js/core';
import en from 'react-phone-number-input/locale/en.json';
import flags from 'react-phone-number-input/flags';

// Generate country options with calling codes
const generateCountryOptions = () => {
    const countries = getCountries();
    const options = countries.map((country) => {
        const callingCode = getCountryCallingCode(country);
        const countryName = en[country] || country;
        return {
            id: country,
            code: country,
            label: `${countryName}`,
            dialCode: `+${callingCode}`,
            flag: country,
        };
    });
    // Sort countries alphabetically by label (country name)
    return options.sort((a, b) => a.label.localeCompare(b.label));
};

interface CountryOption {
    id: string;
    code: Country;
    label: string;
    dialCode: string;
    flag: string;
}

export interface PhoneInputProps {
    /** ID of the number input, generated when not given */
    id?: string;
    /** Current phone number value */
    value?: E164Number | undefined;
    /** Callback when value changes */
    onChange?: (value: E164Number | undefined) => void;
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
    /** Default country code (e.g., 'US', 'GB') */
    defaultCountry?: Country;
}

const PhoneInput: React.FC<PhoneInputProps> = ({
    id,
    value,
    onChange,
    label,
    placeholder = 'Enter phone number',
    required = false,
    disabled = false,
    error = false,
    helperText,
    size = 'small',
    fullWidth = true,
    defaultCountry = 'US',
}) => {
    const generatedId = useId();
    const inputId = id ?? generatedId;
    const countryOptions = React.useMemo(() => generateCountryOptions(), []);
    
    // Parse the current country from the phone number value
    const getCurrentCountry = React.useCallback((): CountryOption => {
        if (value && typeof value === 'string' && value.startsWith('+')) {
            // Try to find matching country by dial code
            const foundCountry = countryOptions.find((country) =>
                value.startsWith(country.dialCode)
            );
            if (foundCountry) return foundCountry;
        }
        
        // Return default country
        return countryOptions.find((c) => c.code === defaultCountry) || countryOptions[0];
    }, [value, defaultCountry, countryOptions]);

    const [selectedCountry, setSelectedCountry] = React.useState<CountryOption>(getCurrentCountry());
    const [phoneNumber, setPhoneNumber] = React.useState<string>(() => {
        if (value && typeof value === 'string') {
            // Remove the dial code from the value to show just the number
            const dialCode = selectedCountry.dialCode;
            return value.startsWith(dialCode) ? value.slice(dialCode.length) : value;
        }
        return '';
    });

    // Update when value prop changes externally
    React.useEffect(() => {
        const currentCountry = getCurrentCountry();
        setSelectedCountry(currentCountry);
        if (value && typeof value === 'string') {
            const dialCode = currentCountry.dialCode;
            setPhoneNumber(value.startsWith(dialCode) ? value.slice(dialCode.length) : value);
        } else {
            setPhoneNumber('');
        }
    }, [value, getCurrentCountry]);

    const handlePhoneNumberChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const newNumber = event.target.value.replace(/[^\d]/g, ''); // Only allow digits
        setPhoneNumber(newNumber);
        
        // Combine with country code
        const fullNumber = newNumber
            ? (`${selectedCountry.dialCode}${newNumber}` as E164Number)
            : undefined;
        onChange?.(fullNumber);
    };

    // Render flag component
    const FlagComponent = flags[selectedCountry.code];
    const [anchorEl, setAnchorEl] = React.useState<HTMLDivElement | null>(null);

    return (
        <Box ref={setAnchorEl}>
            {label && (
                <Typography component="label" htmlFor={inputId} variant="body2" sx={{ display: 'block', mb: 1, fontWeight: 500 }}>
                    {label}
                    {required && <Typography component="span" sx={{ color: 'error.main' }}> *</Typography>}
                </Typography>
            )}
            <TextField
                id={inputId}
                value={phoneNumber}
                onChange={handlePhoneNumberChange}
                placeholder={placeholder}
                disabled={disabled}
                error={error}
                helperText={helperText}
                variant="outlined"
                size={size}
                fullWidth={fullWidth}
                type="tel"
                sx={{
                    '& .MuiInputBase-root': {
                        '--text-field-width': '100%',
                    },
                }}
                InputProps={{
                    startAdornment: (
                        <InputAdornment position="start" sx={{ mr: 0 }}>
                            <Box
                                sx={{
                                    position: 'relative',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: 0.5,
                                    borderRight: 1,
                                    borderColor: 'divider',
                                    pr: 1.5,
                                    mr: 1.5,
                                }}
                            >
                                <Box
                                    sx={{
                                        width: 24,
                                        height: 16,
                                        display: 'flex',
                                        alignItems: 'center',
                                        '& svg': {
                                            width: '100%',
                                            height: '100%',
                                        },
                                    }}
                                >
                                    {FlagComponent && <FlagComponent title={selectedCountry.label} />}
                                </Box>
                                <Typography variant="body2" color="text.primary">
                                    {selectedCountry.dialCode}
                                </Typography>
                                <Select
                                    value={selectedCountry.code}
                                    onChange={(e) => {
                                        const newCountry = countryOptions.find(
                                            (c) => c.code === e.target.value
                                        );
                                        if (newCountry) {
                                            setSelectedCountry(newCountry);
                                            const fullNumber = phoneNumber
                                                ? (`${newCountry.dialCode}${phoneNumber}` as E164Number)
                                                : undefined;
                                            onChange?.(fullNumber);
                                        }
                                    }}
                                    disabled={disabled}
                                    variant="standard"
                                    IconComponent={KeyboardArrowDown}
                                    disableUnderline
                                    sx={{
                                        position: 'absolute',
                                        left: 0,
                                        top: 0,
                                        width: '100%',
                                        height: '100%',
                                        opacity: 0,
                                        '.MuiSelect-select': {
                                            padding: 0,
                                        },
                                    }}
                                    MenuProps={{
                                        anchorEl: anchorEl,
                                        PaperProps: {
                                            style: {
                                                maxHeight: 240,
                                                width: anchorEl?.offsetWidth || 300,
                                            },
                                        },
                                        anchorOrigin: {
                                            vertical: 'bottom',
                                            horizontal: 'left',
                                        },
                                        transformOrigin: {
                                            vertical: 'top',
                                            horizontal: 'left',
                                        },
                                    }}
                                >
                                    {countryOptions.map((country) => {
                                        const CountryFlag = flags[country.code];
                                        return (
                                            <MenuItem key={country.id} value={country.code}>
                                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                                    <Box
                                                        sx={{
                                                            width: 24,
                                                            height: 16,
                                                            display: 'flex',
                                                            alignItems: 'center',
                                                            '& svg': {
                                                                width: '100%',
                                                                height: '100%',
                                                            },
                                                        }}
                                                    >
                                                        {CountryFlag && <CountryFlag title={country.label} />}
                                                    </Box>
                                                    <Typography variant="body2">
                                                        {country.label}
                                                    </Typography>
                                                    <Typography variant="body2" color="text.secondary">
                                                        {country.dialCode}
                                                    </Typography>
                                                </Box>
                                            </MenuItem>
                                        );
                                    })}
                                </Select>
                            </Box>
                        </InputAdornment>
                    ),
                }}
            />
        </Box>
    );
};

export default PhoneInput;
