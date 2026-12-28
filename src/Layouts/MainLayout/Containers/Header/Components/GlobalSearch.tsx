import { useState, useEffect, useRef } from 'react';
import Dialog from '@mui/material/Dialog';
import InputBase from '@mui/material/InputBase';
import Stack from '@mui/material/Stack';
import IconButton from '@mui/material/IconButton';
import Box from '@mui/material/Box';
import Divider from '@mui/material/Divider';
import { styled, alpha, useTheme } from '@mui/material/styles';
import { FiSearch, FiX } from 'react-icons/fi';
import SearchResults from './SearchResults';
import debounce from 'lodash.debounce';

interface GlobalSearchProps {
    open: boolean;
    onClose: () => void;
}

// Transparent Dialog Wrapper
const StyledDialog = styled(Dialog)(({ theme }) => ({
    '& .MuiBackdrop-root': {
        backdropFilter: 'blur(4px)',
        backgroundColor: 'rgba(0, 0, 0, 0.4)',
    },
    '& .MuiDialog-container': {
        alignItems: 'flex-start', // Align to top
        paddingTop: '100px', // Top offset
    },
    '& .MuiDialog-paper': {
        backgroundColor: 'transparent',
        boxShadow: 'none',
        overflow: 'visible', // Allow children to flow out if needed, though we constrain them
        maxWidth: 730,
        width: '100%',
        margin: theme.spacing(2),
    },
}));

// Visual Search Bar (Pill)
const SearchBarContainer = styled(Box)(({ theme }) => ({
    backgroundColor: theme.palette.background.paper,
    borderRadius: 25, // Pill shape
    boxShadow: '0 8px 32px rgba(0, 0, 0, 0.15)',
    border: `2px solid ${theme.palette.primary.main}`,
    display: 'flex',
    alignItems: 'center',
    padding: theme.spacing(0.5, 2),
    width: '100%',
}));

const SearchInput = styled(InputBase)(({ theme }) => ({
    flex: 1,
    padding: theme.spacing(1, 1),
    fontSize: '1.1rem',
    color: theme.palette.text.primary,
    '& input::placeholder': {
        color: theme.palette.text.secondary,
        opacity: 0.8,
    },
}));

export default function GlobalSearch({ open, onClose }: GlobalSearchProps) {
    const theme = useTheme();
    const [query, setQuery] = useState('');
    const [debouncedQuery, setDebouncedQuery] = useState('');
    const inputRef = useRef<HTMLInputElement>(null);

    // Focus input when opened
    useEffect(() => {
        if (open) {
            setTimeout(() => {
                inputRef.current?.focus();
            }, 100);
        }
    }, [open]);

    // Reset query when closed
    useEffect(() => {
        if (!open) {
            const timer = setTimeout(() => {
                setQuery('');
                setDebouncedQuery('');
            }, 200);
            return () => clearTimeout(timer);
        }
    }, [open]);

    // Debounce query update
    useEffect(() => {
        const handler = debounce((val: string) => {
            setDebouncedQuery(val);
        }, 500);

        handler(query);

        return () => {
            handler.cancel();
        };
    }, [query]);

    return (
        <StyledDialog
            open={open}
            onClose={onClose}
            fullWidth
            scroll="paper"
        >
            <Stack spacing={2}> {/* Search Bar + Results Spacer */}

                {/* Search Bar */}
                <SearchBarContainer>
                    <Box sx={{ display: 'flex', alignItems: 'center', pl: 1 }}>
                        <FiSearch size={24} color={theme.palette.text.secondary} />
                    </Box>

                    <Divider orientation="vertical" variant="middle" flexItem sx={{ mx: 1.5, height: 24, alignSelf: 'center', borderColor: alpha(theme.palette.primary.main, 0.5) }} />

                    <SearchInput
                        inputRef={inputRef}
                        autoFocus
                        placeholder="Start Search..."
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        fullWidth
                    />

                    <IconButton size="small" aria-label="Clear search" onClick={() => setQuery('')} sx={{ color: 'text.disabled', mr: 0.5 }}>
                        <FiX size={20} />
                    </IconButton>
                </SearchBarContainer>

                {/* Results Pane */}
                {/* Only show results if query is present, or if you want recent items logic. For now, checking query */}
                <Box sx={{
                    opacity: open ? 1 : 0,
                    transform: open ? 'translateY(0)' : 'translateY(-10px)',
                    transition: 'all 0.3s ease-in-out',
                    visibility: open ? 'visible' : 'hidden'
                }}>
                    <SearchResults query={debouncedQuery} onResultClick={onClose} />
                </Box>

            </Stack>
        </StyledDialog>
    );
}
