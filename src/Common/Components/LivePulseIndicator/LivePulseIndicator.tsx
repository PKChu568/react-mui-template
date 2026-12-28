import React from 'react';
import { Box, type BoxProps, keyframes, styled } from '@mui/material';

const ripple = keyframes`
  0% {
    transform: scale(0.8);
    opacity: 1;
  }
  100% {
    transform: scale(2.4);
    opacity: 0;
  }
`;

const PulseDot = styled(Box, {
    shouldForwardProp: (prop) => prop !== 'dotColor' && prop !== 'size',
})<{ dotColor?: string; size?: number }>(({ theme, dotColor, size = 8 }) => ({
    width: size,
    height: size,
    backgroundColor: dotColor || theme.palette.success.main,
    borderRadius: '50%',
    position: 'relative',
    color: dotColor || theme.palette.success.main,
    boxShadow: 'none',
    '&::after': {
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        borderRadius: '50%',
        animation: `${ripple} 1.2s infinite ease-in-out`,
        border: '1px solid currentColor',
        content: '""',
    },
}));

export interface LivePulseIndicatorProps extends BoxProps {
    color?: string;
    size?: number;
}

export const LivePulseIndicator: React.FC<LivePulseIndicatorProps> = ({
    color,
    size = 8,
    sx,
    ...props
}) => {
    return (
        <PulseDot
            dotColor={color}
            size={size}
            sx={sx}
            {...props}
        />
    );
};

export default LivePulseIndicator;
