import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    Popover,
    Box,
    Typography,
    IconButton,
    Stack,
    Switch,
    Button,
    Divider,
    Skeleton,
    List,
    ListItem,
    ListItemIcon,
    ListItemText,
} from '@mui/material';
import { styled, useTheme } from '@mui/material/styles';
import { FiX, FiBell } from 'react-icons/fi';
import { LuBox } from "react-icons/lu";
import { useGetNotificationsQuery, useMarkAsReadMutation, useMarkAllAsReadMutation } from '@/Services/Notification';
import type { INotification } from '@/Services/Notification/Interfaces';
import { format } from 'date-fns';

const AntSwitch = styled(Switch)(({ theme }) => ({
    width: 32,
    height: 18,
    padding: 0,
    display: 'flex',
    '&:active': {
        '& .MuiSwitch-thumb': {
            width: 15,
        },
        '& .MuiSwitch-switchBase.Mui-checked': {
            transform: 'translateX(9px)',
        },
    },
    '& .MuiSwitch-switchBase': {
        padding: 2,
        '&.Mui-checked': {
            transform: 'translateX(14px)',
            color: theme.palette.common.white,
            '& + .MuiSwitch-track': {
                opacity: 1,
                backgroundColor: theme.palette.primary.main,
            },
        },
    },
    '& .MuiSwitch-thumb': {
        boxShadow: '0 2px 4px 0 rgb(0 35 11 / 20%)',
        width: 14,
        height: 14,
        borderRadius: 7,
        transition: theme.transitions.create(['width'], {
            duration: 200,
        }),
    },
    '& .MuiSwitch-track': {
        borderRadius: 18 / 2,
        opacity: 1,
        backgroundColor:
            theme.palette.mode === 'dark' ? 'rgba(255,255,255,.35)' : 'rgba(0,0,0,.25)',
        boxSizing: 'border-box',
    },
}));

const UnreadDot = styled(Box)(({ theme }) => ({
    width: 8,
    height: 8,
    borderRadius: '50%',
    backgroundColor: theme.palette.primary.main,
    marginLeft: theme.spacing(1),
    flexShrink: 0,
}));

interface NotificationsProps {
    anchorEl: HTMLButtonElement | null;
    open: boolean;
    onClose: () => void;
}

const PAGE_SIZE = 10;

// Helper function to pick icon based on category/message context
const getNotificationIcon = (notification: INotification, textColor: string) => {
    switch (notification.categoryId) {
        case 1:
            return <LuBox size={20} color={textColor} />;
        default:
            return <FiBell size={20} color={textColor} />;
    }
};

export default function Notifications({ anchorEl, open, onClose }: Readonly<NotificationsProps>) {
    const theme = useTheme();
    const navigate = useNavigate();
    const [unreadOnly, setUnreadOnly] = useState(false);
    const [page, setPage] = useState(1);
    const [notifications, setNotifications] = useState<INotification[]>([]);

    const { data, isLoading, isFetching, isError, refetch } = useGetNotificationsQuery(
        { page, pageSize: PAGE_SIZE, unreadOnly },
        { skip: !open }
    );

    // Reset page and list when toggle changes
    useEffect(() => {
        setPage(1);
        setNotifications([]);
    }, [unreadOnly]);

    // Append new data to list
    useEffect(() => {
        if (data?.items) {
            if (page === 1) {
                setNotifications(data.items);
            } else {
                setNotifications((prev) => {
                    // Deduplicate to be safe
                    const existingIds = new Set(prev.map(p => p.id));
                    const newItems = data.items.filter(item => !existingIds.has(item.id));
                    return [...prev, ...newItems];
                });
            }
        }
    }, [data, page]);

    const handleToggleUnread = (event: React.ChangeEvent<HTMLInputElement>) => {
        setUnreadOnly(event.target.checked);
    };

    const loadMore = () => {
        if (data?.hasNextPage && !isFetching) {
            setPage((prev) => prev + 1);
        }
    };

    const [markAllAsRead] = useMarkAllAsReadMutation();

    const handleMarkAllRead = async () => {
        try {
            await markAllAsRead().unwrap();
        } catch (err) {
            console.error("Failed to mark all notifications as read", err);
        }
    };

    const [markAsRead] = useMarkAsReadMutation();

    const handleNotificationClick = async (notification: INotification) => {
        if (!notification.isRead) {
            try {
                await markAsRead({ id: notification.id }).unwrap();
            } catch (err) {
                console.error("Failed to mark notification as read", err);
            }
        }
        if (notification.url) {
            navigate(notification.url);
            onClose();
        }
    };

    // Render content based on state
    const renderContent = () => {
        // 1. Error state
        if (isError) {
            return (
                <Stack alignItems="center" justifyContent="center" sx={{ height: 350, p: 3, textAlign: 'center' }}>
                    <Typography variant="body1" sx={{ mb: 2 }}>Failed to load notifications!</Typography>
                    <Button variant="outlined" onClick={refetch}>Try again!</Button>
                </Stack>
            );
        }

        // 2. Loading initial data state
        if (isLoading && page === 1) {
            return (
                <List sx={{ width: '100%' }}>
                    {[1, 2, 3, 4, 5].map((skeleton) => (
                        <ListItem key={skeleton} alignItems="flex-start" sx={{ py: 2 }}>
                            <ListItemIcon sx={{ minWidth: 40, mt: 0.5 }}>
                                <Skeleton variant="circular" width={32} height={32} />
                            </ListItemIcon>
                            <ListItemText
                                primary={<Skeleton variant="text" width="90%" height={24} />}
                                secondary={<Skeleton variant="text" width="40%" height={20} />}
                            />
                            <Skeleton variant="circular" width={8} height={8} sx={{ ml: 1, mt: 1 }} />
                        </ListItem>
                    ))}
                </List>
            );
        }

        // 3. Empty state
        if (!isLoading && notifications.length === 0) {
            return (
                <Stack alignItems="center" justifyContent="center" sx={{ height: 350, p: 3, textAlign: 'center' }}>
                    <Typography variant="body1" color="text.secondary">
                        {unreadOnly ? 'No unread notifications available to display!' : 'No notifications available to display!'}
                    </Typography>
                </Stack>
            );
        }

        // 4. Data list
        return (
            <Box sx={{ flexGrow: 1, overflowY: 'auto' }}>
                <List disablePadding>
                    {notifications.map((notification, index) => (
                        <Box key={notification.id}>
                            {index > 0 && <Divider sx={{ borderColor: 'rgba(0,0,0,0.04)' }} />}
                            <ListItem
                                alignItems="flex-start"
                                sx={{
                                    py: 2,
                                    px: 3,
                                    cursor: notification.url ? 'pointer' : 'default',
                                    '&:hover': notification.url ? { bgcolor: 'rgba(0,0,0,0.02)' } : {}
                                }}
                                onClick={() => handleNotificationClick(notification)}
                            >
                                <ListItemIcon sx={{ minWidth: 50, mt: 0.5 }}>
                                    <Box sx={{ width: 36, height: 36, borderRadius: '50%', border: '1px solid', borderColor: 'divider', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                        {getNotificationIcon(notification, theme.palette.text.secondary)}
                                    </Box>
                                </ListItemIcon>
                                <ListItemText
                                    primary={
                                        <Typography variant="body2" sx={{ color: 'text.primary', fontWeight: 400, lineHeight: 1.5 }}>
                                            {notification.message}
                                        </Typography>
                                    }
                                    secondary={
                                        <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block', mt: 0.5 }}>
                                            {format(new Date(notification.createdAt), 'MM/dd/yyyy HH:mm:ss')}
                                        </Typography>
                                    }
                                />
                                {!notification.isRead && <UnreadDot />}
                            </ListItem>
                        </Box>
                    ))}

                    {/* Load more appending state or button */}
                    {data?.hasNextPage && (
                        <Box sx={{ p: 2, textAlign: 'center' }}>
                            {isFetching ? (
                                <Stack spacing={2} sx={{ py: 2, px: 3 }}>
                                    <Stack direction="row" spacing={2} alignItems="flex-start">
                                        <Skeleton variant="circular" width={36} height={36} />
                                        <Box sx={{ width: '100%' }}>
                                            <Skeleton variant="text" width="90%" height={24} />
                                            <Skeleton variant="text" width="40%" height={20} />
                                        </Box>
                                    </Stack>
                                </Stack>
                            ) : (
                                <Button variant="text" size="small" onClick={loadMore} sx={{ textTransform: 'none', color: 'text.secondary', fontWeight: 600 }}>
                                    Load more
                                </Button>
                            )}
                        </Box>
                    )}
                </List>
            </Box>
        );
    };

    return (
        <Popover
            open={open}
            anchorEl={anchorEl}
            onClose={onClose}
            anchorOrigin={{
                vertical: 'bottom',
                horizontal: 'right',
            }}
            transformOrigin={{
                vertical: 'top',
                horizontal: 'right',
            }}
            slotProps={{
                paper: {
                    sx: {
                        width: 400,
                        maxHeight: 600,
                        display: 'flex',
                        flexDirection: 'column',
                        mt: 1.5,
                        boxShadow: '0px 10px 40px -10px rgba(0,0,0,0.1)',
                        borderRadius: 2,
                        border: '1px solid',
                    borderColor: 'divider'
                    }
                }
            }}
        >
            <Box sx={{ p: 2, pb: 1 }}>
                <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 2 }}>
                    <Typography variant="h6" sx={{ fontWeight: 700, color: 'text.primary' }}>
                        Notifications
                    </Typography>
                    <IconButton size="small" aria-label="Close notifications" onClick={onClose} sx={{ color: 'text.secondary' }}>
                        <FiX size={20} />
                    </IconButton>
                </Stack>

                <Stack direction="row" alignItems="center" justifyContent="space-between">
                    <Stack direction="row" alignItems="center" spacing={1.5}>
                        <Typography variant="body2" sx={{ color: 'text.secondary', fontWeight: 500 }}>All</Typography>
                        <AntSwitch checked={unreadOnly} onChange={handleToggleUnread} />
                        <Typography variant="body2" sx={{ color: 'text.secondary', fontWeight: 500 }}>Unread</Typography>
                    </Stack>
                    <Button variant="text" size="small" onClick={handleMarkAllRead} sx={{ textTransform: 'none', fontWeight: 600 }}>
                        Mark all as read
                    </Button>
                </Stack>
            </Box>

            <Divider sx={{ mt: 1, borderColor: theme.palette.grey[50] }} />

            {renderContent()}

        </Popover>
    );
}
