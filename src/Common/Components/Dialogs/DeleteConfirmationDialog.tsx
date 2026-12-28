
import React from 'react';
import {
    Dialog,
    DialogContent,
    DialogActions,
    Typography,
    IconButton,
    Box,
    Divider
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import { Button } from '../Button';

interface DeleteConfirmationDialogProps {
    open: boolean;
    onClose: () => void;
    onConfirm: () => void;
    title?: string;
    content?: React.ReactNode;
    subContent?: string;
    isLoading?: boolean;
}

export const DeleteConfirmationDialog: React.FC<DeleteConfirmationDialogProps> = ({
    open,
    onClose,
    onConfirm,
    title = 'Delete Item',
    content = 'Are you sure you want to delete this item?',
    subContent = 'This action is permanent and cannot be undone.',
    isLoading = false
}) => {

    return (
        <Dialog
            open={open}
            onClose={onClose}
            maxWidth="sm"

            disablePortal={true}
            slotProps={{
                paper: {
                    sx: {
                        borderRadius: 2,
                        p: 0,
                        overflow: 'hidden',
                    }
                },
                backdrop: {
                    sx: {
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        backgroundColor: 'rgba(0, 0, 0, 0.2)',
                        backdropFilter: 'blur(3px)',
                    }
                }
            }}
            sx={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                '& .MuiDialog-container': {
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                }
            }}
        >
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', px: 3, pt: 2, pb: 1, bgcolor: 'grey.100' }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <Typography variant="subtitle1" fontWeight="bold">
                        {title}
                    </Typography>
                </Box>
                <IconButton onClick={onClose} size="small">
                    <CloseIcon />
                </IconButton>
            </Box>
            <Divider />

            <DialogContent sx={{ px: 3, py: 2 }}>
                <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
                    {content}
                </Typography>
                {subContent && (
                    <Typography variant="body2" color="text.secondary">
                        {subContent}
                    </Typography>
                )}
            </DialogContent>

            <DialogActions sx={{ px: 3, pb: 2, gap: 0 }}>
                <Button
                    onClick={onClose}
                    variant="outlined"
                    color="inherit"
                    disabled={isLoading}
                    sx={{ borderColor: 'divider', mx: 1, minWidth: 100 }}
                >
                    Close
                </Button>
                <Button
                    onClick={onConfirm}
                    variant="contained"
                    color="error"
                    loading={isLoading}
                    autoFocus
                    sx={{ minWidth: 100 }}
                >
                    Delete
                </Button>
            </DialogActions>
        </Dialog>
    );
};
