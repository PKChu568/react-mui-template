import { Snackbar, Alert, Slide, type SlideProps, Box, Typography } from '@mui/material';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutline';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import WarningAmberIcon from '@mui/icons-material/WarningAmber';
import { ToastContext, type ToastSeverity } from './ToastContext';
import { toast } from './toast';
import React, { useState, useCallback, useEffect, useMemo } from 'react';

function SlideTransition(props: Readonly<SlideProps>) {
    return (
        <Slide
            {...props}
            direction="left"
            easing={{
                enter: "cubic-bezier(0.175, 0.885, 0.32, 1.1)",
                exit: "cubic-bezier(0.6, 0.05, 0.735, 0.05)"
            }}
            timeout={{ enter: 400, exit: 200 }}
        />
    );
}

export const ToastProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [open, setOpen] = useState(false);
    const [message, setMessage] = useState('');
    const [caption, setCaption] = useState<string | undefined>(undefined);
    const [severity, setSeverity] = useState<ToastSeverity>('info');

    const showToast = useCallback((msg: string, sev: ToastSeverity, cap?: string) => {
        setMessage(msg);
        setCaption(cap);
        setSeverity(sev);
        setOpen(true);
    }, []);

    const handleClose = (_event?: React.SyntheticEvent | Event, reason?: string) => {
        if (reason === 'clickaway') {
            return;
        }
        setOpen(false);
    };

    const successNotify = useCallback((msg: string, cap?: string) => showToast(msg, 'success', cap), [showToast]);
    const errorNotify = useCallback((msg: string, cap?: string) => showToast(msg, 'error', cap), [showToast]);
    const infoNotify = useCallback((msg: string, cap?: string) => showToast(msg, 'info', cap), [showToast]);
    const warningNotify = useCallback((msg: string, cap?: string) => showToast(msg, 'warning', cap), [showToast]);

    useEffect(() => {
        toast.register({
            success: successNotify,
            error: errorNotify,
            info: infoNotify,
            warning: warningNotify,
        });
    }, [successNotify, errorNotify, infoNotify, warningNotify]);

    const contextValue = useMemo(() => ({
        successNotify,
        errorNotify,
        infoNotify,
        warningNotify
    }), [successNotify, errorNotify, infoNotify, warningNotify]);

    return (
        <ToastContext.Provider value={contextValue}>
            {children}
            <Snackbar
                open={open}
                autoHideDuration={4000}
                onClose={handleClose}
                anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
                slots={{ transition: SlideTransition }}
            >
                <Alert
                    onClose={handleClose}
                    severity={severity}
                    iconMapping={{
                        success: <CheckCircleOutlineIcon fontSize="inherit" />,
                        error: <ErrorOutlineIcon fontSize="inherit" />,
                        info: <InfoOutlinedIcon fontSize="inherit" />,
                        warning: <WarningAmberIcon fontSize="inherit" />,
                    }}
                    sx={{
                        width: '400px',
                        backgroundColor: (theme) => {
                            if (theme.palette.mode === 'dark') {
                                return theme.palette[severity].toastBg;
                            }
                            return theme.palette[severity].toastBg;
                        },
                        color: (theme) => theme.palette[severity].contrastText,
                        borderRadius: '12px',
                        boxShadow: (theme) => theme.palette.mode === 'dark' ? '0 4px 12px rgba(0,0,0,0.4)' : '0 4px 12px rgba(0,0,0,0.05)',
                        alignItems: 'flex-start',
                        padding: '16px',
                        '& .MuiAlert-icon': {
                            color: (theme) => theme.palette[severity].main,
                            fontSize: '28px',
                            backgroundColor: (theme) => theme.palette[severity].toastIconBg,
                            padding: '8px',
                            borderRadius: '8px',
                            boxShadow: (theme) => theme.palette.mode === 'dark'
                                ? '0 2px 4px rgba(0,0,0,0.3)'
                                : '0 2px 4px rgba(0,0,0,0.05)',  
                            marginRight: '16px',
                            marginTop: 0,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center'
                        },
                        '& .MuiAlert-message': {
                            padding: 0,
                            width: '100%',
                            color: (theme) => theme.palette.text.primary,
                        },
                        '& .MuiAlert-action': {
                            padding: 0,
                            marginRight: -1,
                            marginTop: -0.5,
                            color: (theme) => theme.palette.text.secondary,
                        }
                    }}
                >
                    <Box>
                        <Typography variant="subtitle1" sx={{ fontWeight: 600, lineHeight: 1.2, mb: 0.5, color: 'text.primary' }}>
                            {message}
                        </Typography>
                        {caption && (
                            <Typography
                                variant="body2"
                                sx={{
                                    color: 'text.secondary',
                                    fontWeight: 400,
                                }}
                            >
                                {caption}
                            </Typography>
                        )}
                    </Box>
                </Alert>
            </Snackbar>
        </ToastContext.Provider>
    );
};

export default ToastProvider;
