import React, { useState } from 'react';
import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    IconButton,
    Typography,
    type SxProps,
    type Theme,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import { Button } from '@/Common/Components/Button';
import { NavigationGuard } from '@/Common/Components/Dialogs/NavigationGuard';
import UnsavedChangesDialog from '@/Common/Components/Dialogs/UnsavedChangesDialog';

export interface CommonDialogProps {
    open: boolean;
    onClose: () => void;
    title: string;
    children: React.ReactNode;
    fullWidth?: boolean;
    maxWidth?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
    isDirty?: boolean;

    // Action buttons
    primaryAction?: {
        label?: string;
        onClick: () => void;
        disabled?: boolean;
        loading?: boolean;
        color?: 'inherit' | 'primary' | 'secondary' | 'success' | 'error' | 'info' | 'warning' | 'contrasted';
        type?: 'submit' | 'button' | 'reset';
    };
    secondaryAction?: {
        label?: string;
        onClick: () => void;
        disabled?: boolean;
        loading?: boolean;
        color?: 'inherit' | 'primary' | 'secondary' | 'success' | 'error' | 'info' | 'warning' | 'contrasted';
    };
    tertiaryAction?: {
        label?: string;
        onClick: () => void;
        disabled?: boolean;
    };

    // Styling
    headerSx?: SxProps<Theme>;
    contentSx?: SxProps<Theme>;
    actionsSx?: SxProps<Theme>;
    disablePortal?: boolean;
}

export const CommonDialog: React.FC<CommonDialogProps> = ({
    open,
    onClose,
    title,
    children,
    fullWidth = true,
    maxWidth = 'sm',
    isDirty = false,
    disablePortal = true,
    primaryAction,
    secondaryAction,
    tertiaryAction,
    headerSx,
    contentSx,
    actionsSx,
}) => {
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

    const handleClose = () => {
        if (!primaryAction?.loading && !secondaryAction?.loading) {
            requestClose(onClose);
        }
    };

    return (
        <Dialog
            open={open}
            onClose={handleClose}
            fullWidth={fullWidth}
            maxWidth={maxWidth}
            disablePortal={disablePortal}
            slotProps={{
                paper: {
                    sx: {
                        borderRadius: 2,
                        p: 0,
                        overflow: 'hidden',
                    }
                },
                backdrop: {
                    sx: disablePortal ? {
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        backgroundColor: 'rgba(0, 0, 0, 0.2)',
                        backdropFilter: 'blur(3px)',
                    } : {
                        backgroundColor: 'rgba(0, 0, 0, 0.2)',
                        backdropFilter: 'blur(3px)',
                    }
                }
            }}
            sx={disablePortal ? {
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                zIndex: 1000,
                '& .MuiDialog-container': {
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                }
            } : undefined}
        >
            {/* Header */}
            <DialogTitle
                sx={{
                    m: 0,
                    p: 2,
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    ...headerSx
                }}
            >
                <Typography variant="h6" component="div" sx={{ fontWeight: 600 }}>
                    {title}
                </Typography>
                <IconButton
                    aria-label="close"
                    onClick={handleClose}
                    sx={{
                        color: (theme) => theme.palette.grey[500],
                    }}
                >
                    <CloseIcon />
                </IconButton>
            </DialogTitle>

            {/* Content */}
            <DialogContent dividers sx={{ p: 3, ...contentSx }}>
                {children}
            </DialogContent>

            {/* Actions */}
            {(primaryAction || secondaryAction || tertiaryAction) && (
                <DialogActions sx={{ p: 2, gap: 0.5, justifyContent: 'space-between', ...actionsSx }}>
                    {/* Left side - Tertiary action (Back button) */}
                    {tertiaryAction ? (
                        <Button
                            variant="outlined"
                            color="inherit"
                            onClick={tertiaryAction.onClick}
                            disabled={tertiaryAction.disabled}
                            sx={{ minWidth: 100 }}
                        >
                            {tertiaryAction.label || "Back"}
                        </Button>
                    ) : (
                        <div />
                    )}

                    {/* Right side - Primary and Secondary actions */}
                    <div style={{ display: 'flex', gap: '8px' }}>
                        {secondaryAction && (
                            <Button
                                variant="outlined"
                                color={secondaryAction.color || "inherit"}
                                onClick={() => requestClose(secondaryAction.onClick)}
                                disabled={secondaryAction.disabled || primaryAction?.loading}
                                sx={{ minWidth: 100 }}
                            >
                                {secondaryAction.label || "Cancel"}
                            </Button>
                        )}
                        {primaryAction && (
                            <Button
                                variant="contained"
                                color={primaryAction.color || "contrasted"}
                                onClick={primaryAction.onClick}
                                disabled={primaryAction.disabled}
                                loading={primaryAction.loading}
                                type={primaryAction.type}
                                sx={{ minWidth: 100 }}
                            >
                                {primaryAction.label || "Save"}
                            </Button>
                        )}
                    </div>
                </DialogActions>
            )}

            {isDirty && open && <NavigationGuard onDiscard={onClose} />}
            <UnsavedChangesDialog
                open={showUnsavedDialog}
                onClose={() => {
                    setShowUnsavedDialog(false);
                    setPendingCloseAction(null);
                }}
                onDiscard={handleDiscard}
            />
        </Dialog>
    );
};
