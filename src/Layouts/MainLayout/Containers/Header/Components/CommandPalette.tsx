import { useEffect, useState, type ReactNode } from 'react';
import Autocomplete from '@mui/material/Autocomplete';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import IconButton from '@mui/material/IconButton';
import type { PopperProps } from '@mui/material/Popper';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import useMediaQuery from '@mui/material/useMediaQuery';
import { FiSearch, FiX } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';
import { useGetGlobalSearchQuery } from '@/Services/Search/SearchApi';

const GROUP_LABELS: Record<string, string> = { book: 'Books', chapter: 'Chapters' };
const SHORTCUT = /Mac|iPhone|iPad/.test(navigator.platform) ? '⌘K' : 'Ctrl K';

// Keeps the results inside the dialog instead of in a floating popup
const InlineResults = ({ children }: PopperProps) => <div>{children as ReactNode}</div>;

/** The header's search button and the dialog it opens. Also opens with Cmd+K or Ctrl+K. */
export default function CommandPalette() {
  const navigate = useNavigate();
  const isMobile = useMediaQuery((theme) => theme.breakpoints.down('sm'));
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setOpen(true);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => setSearchTerm(input.trim()), 250);
    return () => clearTimeout(timer);
  }, [input]);

  const { data = [], isFetching } = useGetGlobalSearchQuery({ searchTerm }, { skip: !searchTerm });
  const isSearching = input.trim() !== searchTerm || isFetching;
  // Old results are hidden while searching, so Enter can't open one of them
  const results = isSearching || !input.trim()
    ? []
    : [...data].sort((a, b) => a.entityType.localeCompare(b.entityType));

  const close = () => {
    setOpen(false);
    setInput('');
    setSearchTerm('');
  };

  return (
    <>
      {isMobile ? (
        <IconButton aria-label="Search" onClick={() => setOpen(true)} sx={{ color: 'text.secondary' }}>
          <FiSearch size={20} />
        </IconButton>
      ) : (
        <Button
          variant="outlined"
          color="inherit"
          size="small"
          aria-label="Search"
          aria-keyshortcuts="Meta+K Control+K"
          startIcon={<FiSearch />}
          onClick={() => setOpen(true)}
          sx={{ minWidth: 220, justifyContent: 'flex-start', color: 'text.secondary', borderColor: 'divider' }}
        >
          Search
          <Box component="kbd" sx={{ ml: 'auto', fontFamily: 'inherit', fontSize: 12 }}>{SHORTCUT}</Box>
        </Button>
      )}

      <Dialog
        open={open}
        onClose={close}
        fullScreen={isMobile}
        fullWidth
        maxWidth="sm"
        slotProps={{ paper: { 'aria-label': 'Search' } }}
        sx={{ '& .MuiDialog-container': { alignItems: 'flex-start' } }}
      >
        <Autocomplete
          open
          autoHighlight
          onClose={(_event, reason) => {
            if (reason === 'escape') close();
          }}
          options={results}
          filterOptions={(options) => options}
          groupBy={(option) => GROUP_LABELS[option.entityType] ?? option.entityType}
          getOptionLabel={(option) => option.title}
          getOptionKey={(option) => option.id}
          value={null}
          onChange={(_event, option) => {
            if (!option) return;
            close();
            navigate(option.deepLink);
          }}
          inputValue={input}
          onInputChange={(_event, value, reason) => {
            if (reason === 'input' || reason === 'clear') setInput(value);
          }}
          loading={isSearching && !!input.trim()}
          loadingText="Searching…"
          noOptionsText={input.trim() ? `No results for "${input.trim()}"` : 'Type to search books and chapters'}
          forcePopupIcon={false}
          slots={{ popper: InlineResults }}
          slotProps={{ paper: { elevation: 0, sx: { border: 0, borderRadius: 0 } } }}
          renderOption={({ key, ...props }, option) => (
            <Box component="li" key={key} {...props}>
              <Box>
                <Typography variant="body2" color="text.primary">{option.title}</Typography>
                {option.description && (
                  <Typography variant="caption" color="text.secondary">{option.description}</Typography>
                )}
              </Box>
            </Box>
          )}
          renderInput={(params) => (
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, p: 1.5 }}>
              <TextField
                {...params}
                autoFocus
                size="small"
                placeholder="Search books and chapters"
                slotProps={{ htmlInput: { ...params.inputProps, 'aria-label': 'Search books and chapters' } }}
              />
              {isMobile && (
                <IconButton aria-label="Close search" onClick={close}>
                  <FiX size={20} />
                </IconButton>
              )}
            </Box>
          )}
        />
      </Dialog>
    </>
  );
}
