export interface INotification {
    id: string;
    userId: number;
    categoryId: number;
    channelId: number;
    message: string;
    isRead: boolean;
    createdAt: string;
    totalCount: number;
    url?: string;
}
