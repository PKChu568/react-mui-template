import React, { useState } from 'react';
import {
  Box,
  Button,
  Stack,
  Paper,
  Typography,
  IconButton,
  Alert,
  Popover,
  Divider,
  Switch,
  FormControlLabel,
} from '@mui/material';
import {
  DateTimePicker,
  LocalizationProvider,
} from '@mui/x-date-pickers';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import {
  AccessTime,
  Clear,
  CalendarMonth,
  KeyboardArrowDown,
} from '@mui/icons-material';
import dayjs, { Dayjs } from 'dayjs';
import utc from 'dayjs/plugin/utc';
import timezonePlugin from 'dayjs/plugin/timezone';
import { LivePulseIndicator } from '../LivePulseIndicator/LivePulseIndicator';

export interface DateTimeRange {
  startDate: Dayjs | null;
  endDate: Dayjs | null;
  isLive?: boolean;
  rawOption?: string; // e.g. "Last 1 Hour"
}

export interface DateTimeRangePickerProps {
  /** Initial date range values */
  value?: DateTimeRange;
  /** Callback fired when the date range changes */
  onChange?: (range: DateTimeRange) => void;
  /** Whether the component is disabled */
  disabled?: boolean;
  /** Whether the component shows error state */
  error?: boolean;
  /** Helper text to display */
  helperText?: string;
  /** Minimum selectable date */
  minDate?: Dayjs;
  /** Maximum selectable date */
  maxDate?: Dayjs;
  /** Whether to show preset quick selection buttons */
  showPresets?: boolean;
  /** Custom preset options */
  presets?: Array<{
    label: string;
    getValue: () => DateTimeRange;
  }>;
  /** Whether to show clear button */
  showClearButton?: boolean;
  /** Size variant */
  size?: 'small' | 'medium';
  /** Full width */
  fullWidth?: boolean;
  /** Whether to validate that end date is after start date */
  validateRange?: boolean;
  /** Timezone ID for accurate calendar localization */
  timeZone?: string;
}

const DEFAULT_PRESETS = [
  {
    label: 'Last 5 Minutes',
    getValue: (): DateTimeRange => ({
      startDate: dayjs().subtract(5, 'minutes'),
      endDate: dayjs(),
      isLive: false,
      rawOption: 'Last 5 Minutes'
    }),
  },
  {
    label: 'Last 30 Minutes',
    getValue: (): DateTimeRange => ({
      startDate: dayjs().subtract(30, 'minutes'),
      endDate: dayjs(),
      isLive: false,
      rawOption: 'Last 30 Minutes'
    }),
  },
  {
    label: 'Last 1 Hour',
    getValue: (): DateTimeRange => ({
      startDate: dayjs().subtract(1, 'hour'),
      endDate: dayjs(),
      isLive: false,
      rawOption: 'Last 1 Hour'
    }),
  },
  {
    label: 'Last 6 Hours',
    getValue: (): DateTimeRange => ({
      startDate: dayjs().subtract(6, 'hours'),
      endDate: dayjs(),
      isLive: false,
      rawOption: 'Last 6 Hours'
    }),
  },
  {
    label: 'Last 24 Hours',
    getValue: (): DateTimeRange => ({
      startDate: dayjs().subtract(1, 'day'),
      endDate: dayjs(),
      isLive: false,
      rawOption: 'Last 24 Hours'
    }),
  },
  {
    label: 'Last 7 Days',
    getValue: (): DateTimeRange => ({
      startDate: dayjs().subtract(7, 'days'),
      endDate: dayjs(),
      isLive: false,
      rawOption: 'Last 7 Days'
    }),
  },
  {
    label: 'Last 30 Days',
    getValue: (): DateTimeRange => ({
      startDate: dayjs().subtract(30, 'days'),
      endDate: dayjs(),
      isLive: false,
      rawOption: 'Last 30 Days'
    }),
  },
  {
    label: 'This Month',
    getValue: (): DateTimeRange => ({
      startDate: dayjs().startOf('month'),
      endDate: dayjs(),
      isLive: false,
      rawOption: 'This Month'
    }),
  },
];

export const DateTimeRangePicker: React.FC<DateTimeRangePickerProps> = ({
  value,
  onChange,
  disabled = false,
  error = false,
  helperText,
  minDate,
  maxDate,
  showPresets = true,
  presets = DEFAULT_PRESETS,
  showClearButton = true,
  size = 'small',
  fullWidth = false,
  validateRange = true,
  timeZone,
}) => {
  // Ensure timezone support for local checks in this component
  dayjs.extend(utc);
  dayjs.extend(timezonePlugin);
  const [internalValue, setInternalValue] = useState<DateTimeRange>({
    startDate: null,
    endDate: null,
    isLive: false,
  });

  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
  const [tempValue, setTempValue] = useState<DateTimeRange>({
    startDate: null,
    endDate: null,
    isLive: false,
  });

  const [tempIsRealTime, setTempIsRealTime] = useState(true);

  const convertRangeForPicker = (range?: DateTimeRange | null): DateTimeRange => {
    if (!range) return { startDate: null, endDate: null, isLive: false };

    const convert = (d?: Dayjs | null) => {
      if (!d) return null;
      // Parse the wall-clock time into the selected timezone so the picker shows the correct values
      if (timeZone) {
        return dayjs.tz(d.format('YYYY-MM-DDTHH:mm:ss'), timeZone);
      }
      return dayjs(d.format('YYYY-MM-DDTHH:mm:ss'));
    };

    return {
      startDate: range.rawOption ? null : convert(range.startDate),
      endDate: convert(range.endDate),
      isLive: range.isLive,
      rawOption: range.rawOption,
    };
  };

  const currentValue = value || internalValue;
  const isRealTime = currentValue.isLive ?? (!currentValue.endDate && !!currentValue.startDate);

  const [validationError, setValidationError] = useState<string | null>(null);
  const isPopoverOpen = Boolean(anchorEl);



  const handleDisplayClick = (event: React.MouseEvent<HTMLElement>) => {
    if (!disabled) {
      setAnchorEl(event.currentTarget);
      setTempValue(convertRangeForPicker(currentValue));
      // Default to true if currently Realtime OR if entirely empty (new selection)
      setTempIsRealTime(currentValue.isLive ?? (isRealTime || (!currentValue.startDate && !currentValue.endDate)));
    }
  };

  const handlePopoverClose = () => {
    setAnchorEl(null);
    setTempValue({ startDate: null, endDate: null, isLive: false });
    setValidationError(null);
  };

  const handleRangeChange = (newRange: DateTimeRange) => {
    // Validate range if enabled
    if (validateRange && newRange.startDate && newRange.endDate) {
      if (newRange.startDate.isAfter(newRange.endDate)) {
        setValidationError('Start date must be before end date');
        return;
      }
    }

    setValidationError(null);

    if (onChange) {
      onChange(newRange);
    } else {
      setInternalValue(newRange);
    }
  };

  const handleApply = () => {
    // If realtime is on, we ensure endDate is null to signify "Now"
    let finalRange: DateTimeRange;
    // Strip seconds off of any active selection to fix API ranges
    const cleanStart = tempValue.startDate ? tempValue.startDate.startOf('minute') : null;
    const cleanEnd = tempValue.endDate ? tempValue.endDate.startOf('minute') : null;

    if (tempIsRealTime) {
      finalRange = {
        ...tempValue,
        startDate: cleanStart,
        endDate: null,
        isLive: true,
      };
    } else {
      finalRange = {
        ...tempValue,
        startDate: cleanStart,
        endDate: cleanEnd,
        isLive: false,
      };
    }

    handleRangeChange(finalRange);
    handlePopoverClose();
  };

  const handleCancel = () => {
    handlePopoverClose();
  };

  const handleStartDateChange = (newDate: Dayjs | null) => {
    const newRange = {
      ...tempValue,
      startDate: newDate,
    };
    setTempValue(newRange);

    // Clear validation error when user makes changes
    if (validationError) {
      setValidationError(null);
    }
  };

  const handleEndDateChange = (newDate: Dayjs | null) => {
    const newRange = {
      ...tempValue,
      endDate: newDate,
    };
    setTempValue(newRange);

    // If user manually selects end date, turn off realtime
    if (newDate) {
      setTempIsRealTime(false);
    }

    // Clear validation error when user makes changes
    if (validationError) {
      setValidationError(null);
    }
  };

  const handlePresetClick = (preset: { label: string; getValue: () => DateTimeRange }) => {
    if (tempValue.rawOption === preset.label) {
      setTempValue({
        startDate: null,
        endDate: null,
        isLive: false,
      });
    } else {
      const newRange = preset.getValue();
      setTempValue(convertRangeForPicker(newRange));
    }
    setValidationError(null);
  };

  const handleClear = () => {
    setTempValue({
      startDate: null,
      endDate: null,
      isLive: false,
    });
    setValidationError(null);
  };

  const hasValidationError = validationError !== null;
  const showError = error || hasValidationError;
  const displayHelperText = validationError || helperText;

  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <Box sx={{ width: fullWidth ? '100%' : 'auto' }}>
        {/* Display Field */}
        <Paper
          elevation={0}
          onClick={handleDisplayClick}
          sx={{
            py: size === 'small' ? 0 : 1.5,
            px: size === 'small' ? 1 : 2,
            border: 1,
            borderColor: showError ? 'error.main' : 'divider',
            borderRadius: 1,
            backgroundColor: 'background.default',
            cursor: disabled ? 'not-allowed' : 'pointer',
            '&:hover': {
              borderColor: disabled ? 'divider' : 'primary.main',
            },
            minHeight: size === 'small' ? '34px' : '56px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <Stack direction="row" alignItems="center" spacing={1} sx={{ flex: 1 }}>
            <CalendarMonth
              sx={{
                color: disabled ? 'action.disabled' : 'action.active',
                fontSize: size === 'small' ? '0.75rem' : '1.25rem'
              }}
            />
            <Typography
              variant={size === 'small' ? 'caption' : 'body1'}
              component="div"
              sx={{
                color: disabled ? 'text.disabled' : 'text.secondary',
                flex: 1,
                display: 'flex',
                alignItems: 'center',
              }}
            >
              {(() => {
                            const formatForChip = (d?: Dayjs | null) => {
                              if (!d) return '';
                              // If selected timezone provided, check midnight in that timezone
                              if (timeZone) {
                                const tzDate = dayjs.tz(d.format('YYYY-MM-DDTHH:mm:ss'), timeZone);
                                if (tzDate.hour() === 0 && tzDate.minute() === 0) {
                                  return tzDate.format('MMM DD, YYYY');
                                }
                                return tzDate.format('MMM DD, YYYY HH:mm');
                              }

                              // Fallback: if time is exactly midnight, show only date to avoid duplicate-looking times
                              if (d.hour() === 0 && d.minute() === 0) {
                                return d.format('MMM DD, YYYY');
                              }
                              return d.format('MMM DD, YYYY HH:mm');
                            };

                const startText = currentValue.startDate ? formatForChip(currentValue.startDate) : 'Start date';
                if (currentValue.rawOption) {
                  return (
                    <Stack direction="row" alignItems="center" component="span" spacing={1}>
                      <span style={{ fontWeight: 500 }}>{currentValue.rawOption}</span>
                      {isRealTime && (
                        <LivePulseIndicator sx={{ ml: 2, display: 'inline-block' }} />
                      )}
                    </Stack>
                  );
                }
                if (isRealTime) {
                  return (
                    <Stack direction="row" alignItems="center" component="span" spacing={2}>
                      <span>{startText}</span>
                      <span>to</span>
                      <span style={{ fontWeight: 500 }}>Now</span>
                      <LivePulseIndicator sx={{ ml: 2, display: 'inline-block' }} />
                    </Stack>
                  );
                }
                const endText = currentValue.endDate ? formatForChip(currentValue.endDate) : 'End date';
                return `${startText} to ${endText}`;
              })()}
            </Typography>
          </Stack>

          <Stack direction="row" alignItems="center" spacing={0.5}>
            {showClearButton && (currentValue.startDate || currentValue.endDate) && (
              <IconButton
                aria-label="Clear date range"
                size="small"
                onClick={(e) => {
                  e.stopPropagation();
                  handleRangeChange({ startDate: null, endDate: null });
                }}
                disabled={disabled}
                sx={{
                  color: 'action.active',
                  '&:hover': { color: 'error.main' }
                }}
              >
                <Clear fontSize="small" />
              </IconButton>
            )}
            <KeyboardArrowDown
              sx={{
                color: disabled ? 'action.disabled' : 'action.active',
                fontSize: size === 'small' ? '1rem' : '1.25rem'
              }}
            />
          </Stack>
        </Paper>

        {/* Helper Text */}
        {displayHelperText && (
          <Alert
            severity={showError ? 'error' : 'info'}
            sx={{ mt: 1 }}
          >
            {displayHelperText}
          </Alert>
        )}

        {/* Popover with Date Range Picker */}
        <Popover
          open={isPopoverOpen}
          anchorEl={anchorEl}
          onClose={handlePopoverClose}
          anchorOrigin={{
            vertical: 'bottom',
            horizontal: 'left',
          }}
          transformOrigin={{
            vertical: 'top',
            horizontal: 'left',
          }}
          sx={{
            '& .MuiPopover-paper': {
              p: 2,
              minWidth: 400,
              maxWidth: 600,
            },
          }}
        >
          <Stack spacing={2}>
            {/* Realtime Toggle */}
            <Stack direction="row" alignItems="center" justifyContent="space-between">
              <FormControlLabel
                control={
                  <Switch
                    checked={tempIsRealTime}
                    onChange={(e) => setTempIsRealTime(e.target.checked)}
                    size="small"
                  />
                }
                label="Realtime"
              />
            </Stack>

            {/* Date Time Pickers */}
            <Stack
              direction={{ xs: 'column', sm: 'row' }}
              spacing={2}
              alignItems="flex-start"
            >
              <Box sx={{ flex: 1 }}>
                <DateTimePicker
                  label="Start Date & Time"
                  value={tempValue.startDate}
                  onChange={handleStartDateChange}
                  minDate={minDate}
                  maxDate={tempValue.endDate || maxDate}
                  disabled={!!tempValue.rawOption}
                  timezone={timeZone}
                  slotProps={{
                    textField: {
                      size,
                      error: hasValidationError,
                      fullWidth: true,
                    },
                  }}
                />
              </Box>

              {tempIsRealTime ? (
                <Box sx={{ flex: 1 }}>
                  <Paper
                    variant="outlined"
                    sx={{
                      p: size === 'small' ? '8.5px 14px' : '16.5px 14px',
                      borderRadius: 1,
                      borderColor: 'grey.300',
                      color: 'text.disabled',
                      minHeight: size === 'small' ? '40px' : '56px',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'center',
                      position: 'relative',
                    }}
                  >
                    <Typography
                      variant="caption"
                      sx={{
                        position: 'absolute',
                        top: '-9px',
                        left: '14px',
                        bgcolor: 'background.paper',
                        px: 0.5,
                        color: 'text.secondary',
                        fontSize: '0.75rem',
                      }}
                    >
                      End Date & Time
                    </Typography>
                    <Stack direction="row" alignItems="center" spacing={1.5}>
                      <LivePulseIndicator sx={{ ml: 5 }} />
                      <Typography variant={size === 'small' ? 'body2' : 'body1'} sx={{ color: 'text.primary', fontWeight: 500 }}>
                        Now
                      </Typography>
                    </Stack>
                  </Paper>
                </Box>
              ) : (
                <Box sx={{ flex: 1 }}>
                  <DateTimePicker
                    label="End Date & Time"
                    value={tempValue.endDate}
                    onChange={handleEndDateChange}
                    minDate={tempValue.startDate || minDate}
                    maxDate={maxDate}
                    timezone={timeZone}
                    slotProps={{
                      textField: {
                        size,
                        error: hasValidationError,
                        fullWidth: true,
                      },
                    }}
                  />
                </Box>
              )}
            </Stack>

            {/* Validation Error */}
            {hasValidationError && (
              <Alert severity="error">
                {validationError}
              </Alert>
            )}

            {/* Quick Preset Buttons */}
            {showPresets && presets.length > 0 && (
              <>
                <Divider />
                <Box>
                  <Typography variant="subtitle2" color="text.secondary" sx={{ mb: 1 }}>
                    Quick Selection:
                  </Typography>
                  <Stack
                    direction="row"
                    spacing={1}
                    flexWrap="wrap"
                    useFlexGap
                  >
                    {presets.map((preset) => (
                      <Button
                        key={preset.label}
                        variant={tempValue.rawOption === preset.label ? "contained" : "outlined"}
                        color={tempValue.rawOption === preset.label ? "primary" : "secondary"}
                        size="small"
                        onClick={() => handlePresetClick(preset)}
                        startIcon={<AccessTime />}
                        sx={{
                          fontSize: '0.75rem',
                          minWidth: 'auto',
                          whiteSpace: 'nowrap',
                        }}
                      >
                        {preset.label}
                      </Button>
                    ))}
                  </Stack>
                </Box>
              </>
            )}

            <Divider />

            {/* Action Buttons */}
            <Stack direction="row" spacing={1} justifyContent="space-between">
              {showClearButton ? (
                <Button
                  variant="text"
                  onClick={handleClear}
                  startIcon={<Clear />}
                  disabled={!tempValue.startDate && !tempValue.endDate}
                >
                  Clear
                </Button>
              ) : (<Box></Box>)}

              <Stack direction="row" spacing={1}>
                <Button
                  variant="outlined"
                  color='secondary'
                  onClick={handleCancel}
                >
                  Cancel
                </Button>
                <Button
                  variant="contained"
                  color='contrasted'
                  onClick={handleApply}
                  disabled={hasValidationError}
                >
                  Apply
                </Button>
              </Stack>
            </Stack>
          </Stack>
        </Popover>
      </Box>
    </LocalizationProvider>
  );
};

export default DateTimeRangePicker;
