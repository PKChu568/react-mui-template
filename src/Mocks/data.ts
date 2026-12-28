import { PERMISSIONS } from '@/Constants/Permissions';
import type { INotification } from '@/Services/Notification/Interfaces';
import type { IBook } from '@/Services/Books/Interfaces';
import type { IChapter } from '@/Services/Chapters/Interfaces';
import type { ICurrentUserDto } from '@/Services/Users/Interfaces';

const createData = () => ({
  user: {
    userId: 'user-1',
    roleName: 'Administrator',
    firstName: 'Sample',
    lastName: 'User',
    email: 'sample.user@example.com',
    status: 'Active',
    permissions: Object.values(PERMISSIONS),
  } as ICurrentUserDto,
  profilePicture: null as Blob | null,
  books: [
    { id: 1, bookName: 'The Paper Lighthouse', bookDescription: 'A short story about a quiet coastline', createdAt: '2026-01-12T09:00:00Z' },
    { id: 2, bookName: 'Field Notes on Clouds', bookDescription: null, createdAt: '2026-02-03T14:30:00Z' },
  ] as IBook[],
  chapters: [
    { id: 1, bookId: 1, chapterName: 'Arrival at the harbour', chapterDescription: 'The keeper reaches the coast', status: 'Unread', createdAt: '2026-01-13T10:00:00Z' },
    { id: 2, bookId: 1, chapterName: 'The lamp room', chapterDescription: null, status: 'Read', createdAt: '2026-01-14T11:00:00Z' },
    { id: 3, bookId: 2, chapterName: 'Reading the sky', chapterDescription: null, status: 'Unread', createdAt: '2026-02-04T09:15:00Z' },
  ] as IChapter[],
  notifications: [
    { id: 'n1', userId: 1, categoryId: 1, channelId: 1, message: 'The Paper Lighthouse was created', isRead: false, createdAt: '2026-01-12T09:00:00Z', totalCount: 2, url: '/library/books/1' },
    { id: 'n2', userId: 1, categoryId: 2, channelId: 1, message: 'Welcome to the template', isRead: true, createdAt: '2026-01-10T08:00:00Z', totalCount: 2 },
  ] as INotification[],
});

/** The example API's data. It resets when the page reloads. */
export const db = createData();

export const resetDb = () => {
  Object.assign(db, createData());
};
