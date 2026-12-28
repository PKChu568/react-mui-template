import React from 'react';
import { Button as MuiButton, type ButtonProps as MuiButtonProps, CircularProgress, Box } from '@mui/material';
import { Permify } from '../Permify';

export interface ButtonProps extends MuiButtonProps {
    loading?: boolean;
    permissions?: string | string[];
    requireAll?: boolean;
}

const Button: React.FC<ButtonProps> = ({ 
    children, 
    loading = false, 
    disabled, 
    startIcon, 
    onClick, 
    sx, 
    permissions,
    requireAll,
    ...props 
}) => {
    const buttonContent = (
        <MuiButton
            {...props}
            disabled={disabled}
            onClick={loading ? undefined : onClick}
            startIcon={loading ? undefined : startIcon}
            sx={{
                position: 'relative',
                pointerEvents: loading ? 'none' : 'auto',
                // Keep the label on a single line so action buttons don't grow taller
                // / misalign on narrow (mobile) viewports.
                whiteSpace: 'nowrap',
                flexShrink: 0,
                ...sx
            }}
        >
            {loading && (
                <CircularProgress
                    size={24}
                    color="inherit"
                    sx={{
                        position: 'absolute',
                        top: '50%',
                        left: '50%',
                        marginTop: '-12px',
                        marginLeft: '-12px',
                    }}
                />
            )}
            <Box component="span" sx={{ visibility: loading ? 'hidden' : 'visible', whiteSpace: 'nowrap' }}>
                {children}
            </Box>
        </MuiButton>
    );

    if (permissions) {
        return (
            <Permify permissions={permissions} requireAll={requireAll}>
                {buttonContent}
            </Permify>
        );
    }

    return buttonContent;
};

export default Button;
