import { PERMISSIONS } from '@/Constants/Permissions';
import type { INotification } from '@/Services/Notification/Interfaces';
import type { IProject } from '@/Services/Projects/Interfaces';
import type { ITask } from '@/Services/Tasks/Interfaces';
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
  projects: [
    { id: 1, projectName: 'Website redesign', projectDescription: 'New look for the public site', createdAt: '2026-01-12T09:00:00Z' },
    { id: 2, projectName: 'Mobile app', projectDescription: null, createdAt: '2026-02-03T14:30:00Z' },
  ] as IProject[],
  tasks: [
    { id: 1, projectId: 1, taskName: 'Draft the home page', taskDescription: 'Desktop and mobile layouts', status: 'Open', createdAt: '2026-01-13T10:00:00Z' },
    { id: 2, projectId: 1, taskName: 'Choose fonts', taskDescription: null, status: 'Done', createdAt: '2026-01-14T11:00:00Z' },
    { id: 3, projectId: 2, taskName: 'Set up the project', taskDescription: null, status: 'Open', createdAt: '2026-02-04T09:15:00Z' },
  ] as ITask[],
  notifications: [
    { id: 'n1', userId: 1, categoryId: 1, channelId: 1, message: 'Website redesign was created', isRead: false, createdAt: '2026-01-12T09:00:00Z', totalCount: 2, url: '/services/projects/1' },
    { id: 'n2', userId: 1, categoryId: 2, channelId: 1, message: 'Welcome to the template', isRead: true, createdAt: '2026-01-10T08:00:00Z', totalCount: 2 },
  ] as INotification[],
});

/** The example API's data. It resets when the page reloads. */
export const db = createData();

export const resetDb = () => {
  Object.assign(db, createData());
};
