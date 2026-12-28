import React, { useState } from 'react';
import {
  Drawer as MUIDrawer,
  Stack,
  Box,
  Typography,
  type SxProps,
  type Theme,
  Divider,
  IconButton
} from '@mui/material';
import { Close } from '@mui/icons-material';
import { Button } from '@/Common/Components/Button';
import { NavigationGuard } from '@/Common/Components/Dialogs/NavigationGuard';
import UnsavedChangesDialog from '@/Common/Components/Dialogs/UnsavedChangesDialog';

export interface DrawerProps {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  width?: number | string | object;
  maxWidth?: number | string | object;
  anchor?: 'left' | 'right' | 'top' | 'bottom';
  titleFontSize?: string;
  showCloseButton?: boolean;
  isDirty?: boolean;

  // Action buttons
  primaryAction?: {
    label: string;
    onClick: () => void;
    disabled?: boolean;
    loading?: boolean;
    color?: 'inherit' | 'primary' | 'secondary' | 'success' | 'error' | 'info' | 'warning' | 'contrasted';
  };
  secondaryAction?: {
    label: string;
    onClick: () => void;
    disabled?: boolean;
    color?: 'inherit' | 'primary' | 'secondary' | 'success' | 'error' | 'info' | 'warning' | 'contrasted';
  };

  // Styling
  headerSx?: SxProps<Theme>;
  contentSx?: SxProps<Theme>;
  actionsSx?: SxProps<Theme>;
}

export const Drawer: React.FC<DrawerProps> = ({
  open,
  onClose,
  title,
  subtitle,
  children,
  width = 400,
  maxWidth = '100%',
  anchor = 'right',
  titleFontSize,
  showCloseButton = false,
  isDirty = false,
  primaryAction,
  secondaryAction,
  headerSx,
  contentSx,
  actionsSx
}) => {
  const isLoading = primaryAction?.loading;

  const [showUnsavedDialog, setShowUnsavedDialog] = useState(false);
  const [pendingCloseAction, setPendingCloseAction] = useState<(() => void) | null>(null);

  React.useEffect(() => {
    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      if (isDirty && open) {
        e.preventDefault();
        e.returnValue = '';
      }
    };

    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => {
      window.removeEventListener('beforeunload', handleBeforeUnload);
    };
  }, [isDirty, open]);

  const requestClose = (action: () => void) => {
    if (isDirty) {
      setPendingCloseAction(() => action);
      setShowUnsavedDialog(true);
    } else {
      action();
    }
  };

  const handleDiscard = () => {
    if (pendingCloseAction) pendingCloseAction();
    else onClose();
    setShowUnsavedDialog(false);
    setPendingCloseAction(null);
  };

  return (
    <MUIDrawer
      anchor={anchor}
      open={open}
      onClose={isLoading ? undefined : () => requestClose(onClose)}
      sx={{
        zIndex: (theme) => theme.zIndex.drawer - 1000
      }}
      slotProps={{
        paper: {
          sx: {
            width,
            maxWidth,
            pt: 0,
            height: 'calc(100% - 56.3px)',
            top: '56.3px',
            boxSizing: 'border-box',
            borderRadius: 1,
          }
        }
      }}
    >
      <Stack spacing={2} sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
        {/* Header */}
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexShrink: 0,
            bgcolor: 'background.paper',
            pl: 3,
            pr: 2,
            minHeight: { xs: 24, sm: 42 },
            pt: 3,
            ...headerSx
          }}
        >
          <Box>
            <Typography sx={{
              py: 0,
              fontWeight: '600',
              fontSize: titleFontSize || '1rem',
              color: 'text.primary'
            }}>
              {title}
            </Typography>
            {subtitle && (
              <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                {subtitle}
              </Typography>
            )}
          </Box>
          {showCloseButton && (
            <IconButton
              aria-label="Close"
              onClick={() => requestClose(onClose)}
              disabled={isLoading}
              sx={{
                border: '1px solid',
                borderColor: 'divider',
                borderRadius: 1
              }}
            >
              <Close />
            </IconButton>
          )}
        </Box>
        <Box sx={{ pl: 3, pr: 2 }}>
          <Divider />
        </Box>

        {/* Content */}
        <Box sx={{
          flex: 1,
          overflow: 'auto',
          px: 3,
          ...contentSx
        }}>
          {children}
        </Box>

        <Box sx={{ pl: 3, pr: 2 }}>
          <Divider />
        </Box>

        {/* Actions */}
        {(primaryAction || secondaryAction) && (
          <Stack
            direction="row"
            spacing={2}
            justifyContent="flex-end"
            sx={{
              pb: 2,
              px: 3,
              flexShrink: 0,
              mt: 'auto',
              ...actionsSx
            }}
          >
            {secondaryAction && (
              <Button
                variant="outlined"
                size="small"
                onClick={() => requestClose(secondaryAction.onClick)}
                disabled={secondaryAction.disabled || isLoading}
                color={secondaryAction.color || 'inherit'}
                sx={{
                  color: 'text.secondary',
                  borderColor: 'divider',
                  textTransform: 'none',
                  minWidth: 100
                }}
              >
                {secondaryAction.label}
              </Button>
            )}
            {primaryAction && (
              <Button
                variant="contained"
                size="small"
                onClick={primaryAction.onClick}
                disabled={primaryAction.disabled}
                loading={primaryAction.loading}
                color={primaryAction.color || 'contrasted'}
                sx={{
                  textTransform: 'none',
                  minWidth: 100,
                  boxShadow: 'none'
                }}
              >
                {primaryAction.label}
              </Button>
            )}
          </Stack>
        )}
      </Stack>

      {isDirty && open && <NavigationGuard onDiscard={onClose} />}
      <UnsavedChangesDialog
        open={showUnsavedDialog}
        onClose={() => {
          setShowUnsavedDialog(false);
          setPendingCloseAction(null);
        }}
        onDiscard={handleDiscard}
      />
    </MUIDrawer>
  );
};