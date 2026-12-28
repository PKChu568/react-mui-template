import { Stack, Box, Chip } from "@mui/material";
import { Button as MuiButton } from "@mui/material";
import { HiOutlineFilter } from "react-icons/hi";
import { useState, useRef } from "react";
import type { IFilterAttribute } from "../SearchFilter/Interfaces/IFilterAttribute";
import { SearchBar } from "./SearchBar";
import { SearchFilter } from "../SearchFilter";
import { SelectedFilterChip, type SelectedFilter } from "../SelectedFilter";
import { Button } from "@/Common/Components/Button";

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
interface SearchBarWithFiltersProps {
    show?: boolean;
    showFilters?: boolean;
    searchTerm: string;
    handleSearchChange: (value: string) => void;
    handleClearSearch: () => void;
    // Button array and callback
    buttons?: SearchBarButton[];
    onButtonClick?: (id: string, event: React.MouseEvent<HTMLButtonElement>) => void;
    // Props for SearchFilter
    dynamicFilters?: IFilterAttribute[];
    handleApplyFilters?: (selectedFilters: Record<number, number[]>) => void;
    selectedFilters: SelectedFilter[];
    handleRemoveFilter?: (filter: SelectedFilter) => void;
    handleClearAllFilters?: () => void;
    searchPlaceholder: string;
    // Toggle props for Current/All
    toggleProps?: SearchBarToggleProps;
    rightText?: string;
    [key: string]: unknown;
}

const SearchBarWithFilters: React.FC<SearchBarWithFiltersProps> = (props) => {
    const {
        show = true,
        searchTerm,
        handleSearchChange,
        handleClearSearch,
        dynamicFilters,
        handleApplyFilters,
        selectedFilters,
        handleRemoveFilter = () => { },
        handleClearAllFilters = () => { },
        searchPlaceholder,
        buttons,
        onButtonClick,
        showFilters,
        rightText,
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        toggleProps,
        ...rest
    } = props;

    const [filtersOpen, setFiltersOpen] = useState(false);
    const filterBtnRef = useRef<HTMLButtonElement | null>(null);
    const handleClickFilter = () => {
        setFiltersOpen(true);
    }
    const handleClickCloseFilter = () => {
        setFiltersOpen(false);
    };



    return (

        <>
            {show && (
                <>
                    <Stack paddingBottom={1} direction="row" flexWrap="wrap" rowGap={1} justifyContent="space-between" alignItems="center" {...rest}>
                        <Stack direction="row" gap={1} alignItems="center">
                            <SearchBar
                                sx={{ width: 300, maxWidth: '100%' }}
                                value={searchTerm}
                                onChange={handleSearchChange}
                                onClear={handleClearSearch}
                                placeholder={searchPlaceholder}
                            />
                        </Stack>
                        {/* Toggle Switch and Buttons in the same row, plus right text */}
                        <Stack direction="row" alignItems="center">
                            {showFilters && (
                                <>
                                    <MuiButton
                                        variant="outlined"
                                        size="small"
                                        startIcon={<HiOutlineFilter strokeWidth={1.5} />}
                                        onClick={handleClickFilter}
                                        ref={filterBtnRef}
                                        sx={{
                                            textTransform: 'none',
                                            color: 'text.secondary',
                                            borderColor: 'divider',
                                            bgcolor: 'background.paper',
                                            fontWeight: 400,
                                            fontSize: '14px',
                                            height: 36,
                                            px: 2,
                                            '&:hover': {
                                                borderColor: 'divider',
                                                bgcolor: 'action.hover',
                                            }
                                        }}
                                    >
                                        Filter
                                    </MuiButton>
                                    <SearchFilter
                                        id={"filter"}
                                        open={filtersOpen}
                                        anchorEl={filterBtnRef.current}
                                        onClose={handleClickCloseFilter}
                                        filters={dynamicFilters ?? []}
                                        onApply={handleApplyFilters}
                                        activeFilters={selectedFilters}
                                    />
                                </>
                            )}
                            {(buttons || []).map((btn, idx) => (
                                <Button
                                    key={btn.id || btn.label || idx}
                                    disabled={btn.disabled}
                                    loading={btn.loading}
                                    startIcon={btn.icon}
                                    onClick={(e) => onButtonClick?.(btn.id || btn.label || "", e)}
                                    variant={'contained'}
                                    color={btn.color as 'primary' | 'secondary' | 'success' | 'error' | 'info' | 'warning' | 'inherit' | 'contrasted' || 'primary'}
                                    size={'small'}
                                    sx={{ height: 36, textTransform: 'none', px: 2, ml: 1 }}
                                    permissions={btn.permissions}
                                    requireAll={btn.requireAll}
                                >
                                    {btn.label}
                                </Button>
                            ))}
                            {rightText && (
                                <Chip
                                    label={
                                        <Box
                                            component="span"
                                            sx={{
                                                fontSize: '14px',
                                                fontWeight: 500,
                                                lineHeight: 1.2,
                                                letterSpacing: '0em',
                                                color: 'text.primary',
                                            }}>
                                            {rightText.toUpperCase()}
                                        </Box>
                                    }
                                    sx={{
                                        height: 32,
                                        minWidth: 44,
                                        borderRadius: 1,
                                        bgcolor: 'grey.100',
                                        px: 2,
                                        '.MuiChip-label': {
                                            p: 0,
                                        },
                                    }}
                                />
                            )}
                        </Stack>
                    </Stack>
                    <Stack ml={1}>
                        <SelectedFilterChip
                            selectedFilters={selectedFilters}
                            onRemove={handleRemoveFilter}
                            onClearAll={handleClearAllFilters}
                        />
                    </Stack>
                </>
            )}
        </>
    );
};

export default SearchBarWithFilters;
