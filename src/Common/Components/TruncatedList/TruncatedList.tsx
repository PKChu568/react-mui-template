import React from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Tooltip from '@mui/material/Tooltip';

export interface TruncatedListProps<T> {
    items: T[];
    renderItem: (item: T, index: number) => React.ReactNode;
    limit?: number;
    renderOverflow?: (overflowCount: number) => React.ReactNode;
}

export const TruncatedList = <T,>({ items, renderItem, limit = 3, renderOverflow }: TruncatedListProps<T>) => {
    const displayItems = items.slice(0, limit);
    const overflowItems = items.slice(limit);
    const overflowCount = overflowItems.length;

    const tooltipContent = (
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, p: 0.5 }}>
            {overflowItems.map((item, index) => (
                <React.Fragment key={index}>
                    {renderItem(item, limit + index)}
                </React.Fragment>
            ))}
        </Box>
    );

    return (
        <Box sx={{ display: 'flex', gap: 0.5, alignItems: 'center', flexWrap: 'nowrap' }}>
            {displayItems.map((item, index) => renderItem(item, index))}
            {overflowCount > 0 && (
                <Tooltip
                    title={tooltipContent}
                    arrow
                >
                    {renderOverflow ? (
                        <Box component="span">{renderOverflow(overflowCount)}</Box>
                    ) : (
                        <Box sx={{
                            bgcolor: 'action.hover',
                            px: 1,
                            py: 0.5,
                            borderRadius: '999px', // Pill shape to match tags
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            border: '1px solid',
                            borderColor: 'divider',
                            height: '24px', // Standard Chip height
                            boxSizing: 'border-box',
                            cursor: 'default'
                        }}>
                            <Typography variant="caption" color="text.secondary" fontWeight={500}>+{overflowCount}</Typography>
                        </Box>
                    )}
                </Tooltip>
            )}
        </Box>
    );
};
