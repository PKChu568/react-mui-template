import React, { useRef, useState } from 'react';
import Box from '@mui/material/Box';
import ButtonBase from '@mui/material/ButtonBase';
import Typography from '@mui/material/Typography';
import CircularProgress from '@mui/material/CircularProgress';
import FileUploadOutlinedIcon from '@mui/icons-material/FileUploadOutlined';

export interface FileUploadBoxProps {
    readonly label: string;
    readonly hint: string;
    readonly previewUrl: string | null;
    readonly onFileSelect: (file: File) => void;
    readonly disabled?: boolean;
    readonly loading?: boolean;
    readonly uploading?: boolean;
}

export function FileUploadBox({
    label,
    hint,
    previewUrl,
    onFileSelect,
    disabled = false,
    loading = false,
    uploading = false,
}: FileUploadBoxProps) {
    const inputRef = useRef<HTMLInputElement>(null);
    const [isDragOver, setIsDragOver] = useState(false);

    const handleClick = () => {
        if (!disabled && !uploading) inputRef.current?.click();
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) onFileSelect(file);
        e.target.value = '';
    };

    const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        if (!disabled && !uploading) setIsDragOver(true);
    };

    const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        setIsDragOver(false);
    };

    const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        setIsDragOver(false);
        if (disabled || uploading) return;
        const file = e.dataTransfer.files?.[0];
        if (file) onFileSelect(file);
    };

    return (
        <Box>
            <Typography variant="body2" fontWeight={600} sx={{ mb: 1 }}>
                {label}
            </Typography>
            <Box
                sx={{
                    display: 'flex',
                    height: 120,
                    border: '1px solid',
                    borderColor: 'divider',
                    borderRadius: 1,
                    overflow: 'hidden',
                }}
            >
                <Box
                    sx={{
                        flex: 2,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        bgcolor: 'action.hover',
                        borderRight: '1px solid',
                        borderColor: 'divider',
                        overflow: 'hidden',
                    }}
                >
                    {loading ? (
                        <CircularProgress size={32} />
                    ) : previewUrl ? (
                        <Box
                            component="img"
                            src={previewUrl}
                            alt={label}
                            sx={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }}
                        />
                    ) : (
                        <Typography variant="body2" color="text.secondary" textAlign="center">
                            No image
                            <br />
                            selected
                        </Typography>
                    )}
                </Box>
                <ButtonBase
                    component="div"
                    disabled={disabled || uploading}
                    onClick={handleClick}
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop}
                    sx={{
                        flex: 1,
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        bgcolor: isDragOver ? 'action.selected' : 'background.paper',
                        cursor: disabled || uploading ? 'default' : 'pointer',
                        transition: 'background-color 0.15s ease',
                        '&:hover': { bgcolor: disabled || uploading ? 'background.paper' : 'action.hover' },
                    }}
                >
                    {uploading ? (
                        <>
                            <CircularProgress size={24} sx={{ mb: 1 }} />
                            <Typography variant="body2" fontWeight={600} color="primary">
                                Uploading...
                            </Typography>
                        </>
                    ) : (
                        <>
                            <FileUploadOutlinedIcon color={disabled ? 'disabled' : 'primary'} sx={{ mb: 1 }} />
                            <Typography variant="body2" fontWeight={600}>
                                Drop here
                            </Typography>
                            <Typography variant="body2">
                                or{' '}
                                <Typography component="span" color={disabled ? 'text.disabled' : 'primary'} sx={{ cursor: disabled ? 'default' : 'pointer' }}>
                                    Browse files
                                </Typography>
                            </Typography>
                        </>
                    )}
                </ButtonBase>
            </Box>
            <Typography variant="caption" color="text.secondary" sx={{ mt: 0.5, display: 'block' }}>
                {hint}
            </Typography>
            <input
                ref={inputRef}
                type="file"
                accept="image/*"
                style={{ display: 'none' }}
                onChange={handleChange}
            />
        </Box>
    );
}

export default FileUploadBox;
