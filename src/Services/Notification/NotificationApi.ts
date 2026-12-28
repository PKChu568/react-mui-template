import { api } from '../Functions/BaseApi';
import { SERVICE_TAG_TYPES } from '@/Constants/ServiceTagTypes';
import type { INotification, GetNotificationsQuery } from './Interfaces';
import type { IPaginatedResponse } from '@/Common/Interfaces/IPaginatedResponse';

const controller = '/notification/notifications';

export const NotificationApi = api.injectEndpoints({
    endpoints: (build) => ({
        getNotifications: build.query<IPaginatedResponse<INotification>, GetNotificationsQuery | void>({
            query: (params) => {
                if (!params) return `${controller}/me`;
                const queryParams = new URLSearchParams();
                if (params.page !== undefined) queryParams.append('Page', params.page.toString());
                if (params.pageSize !== undefined) queryParams.append('PageSize', params.pageSize.toString());
                if (params.unreadOnly !== undefined) queryParams.append('unreadOnly', params.unreadOnly.toString());

                const queryString = queryParams.toString();
                return queryString ? `${controller}/me?${queryString}` : `${controller}/me`;
            },
            providesTags: (result) =>
                result?.items
                    ? [
                        { type: SERVICE_TAG_TYPES.NOTIFICATIONS, id: 'LIST' },
                        ...result.items.map(({ id }) => ({ type: SERVICE_TAG_TYPES.NOTIFICATIONS, id })),
                    ]
                    : [{ type: SERVICE_TAG_TYPES.NOTIFICATIONS, id: 'LIST' }],
        }),
        markAsRead: build.mutation<void, { id: string }>({
            query: ({ id }) => ({
                url: `${controller}/${id}/read`,
                method: 'PATCH',
            }),
            invalidatesTags: (_, __, { id }) => [
                { type: SERVICE_TAG_TYPES.NOTIFICATIONS, id },
                { type: SERVICE_TAG_TYPES.NOTIFICATIONS, id: 'LIST' },
                { type: SERVICE_TAG_TYPES.NOTIFICATIONS, id: 'UNREAD_COUNT' }
            ],
        }),
        markAllAsRead: build.mutation<void, void>({
            query: () => ({
                url: `${controller}/me/read`,
                method: 'PATCH',
            }),
            invalidatesTags: [
                { type: SERVICE_TAG_TYPES.NOTIFICATIONS, id: 'LIST' },
                { type: SERVICE_TAG_TYPES.NOTIFICATIONS, id: 'UNREAD_COUNT' }
            ],
        }),
        getUnreadCount: build.query<{ unreadCount: number }, void>({
            query: () => `${controller}/me/unread-count`,
            providesTags: [{ type: SERVICE_TAG_TYPES.NOTIFICATIONS, id: 'UNREAD_COUNT' }],
        }),
    }),
});

export const {
    useGetNotificationsQuery,
    useMarkAsReadMutation,
    useMarkAllAsReadMutation,
    useGetUnreadCountQuery,
} = NotificationApi;
