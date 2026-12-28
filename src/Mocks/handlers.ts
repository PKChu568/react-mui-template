import { http, HttpResponse } from 'msw';
import { ENV } from '@/Constants/Env';
import type { ICreateProject, IProject } from '@/Services/Projects/Interfaces';
import type { TaskStatus } from '@/Services/Tasks/Interfaces';
import type { IUpdateCurrentUserRequest } from '@/Services/Users/Interfaces';
import { db } from './data';

const url = (path: string) => `${ENV.baseUrl}${path}`;
const notFound = () => HttpResponse.json({ title: 'Not found' }, { status: 404 });
const noContent = () => new HttpResponse(null, { status: 204 });
const matches = (text: string, search: string | null) => text.toLowerCase().includes((search ?? '').toLowerCase());

const paginate = <T>(items: T[], params: URLSearchParams) => {
  const page = Number(params.get('page') ?? params.get('Page') ?? 1);
  const pageSize = Number(params.get('pageSize') ?? params.get('PageSize') ?? 10);
  const totalPages = Math.ceil(items.length / pageSize);
  return HttpResponse.json({
    items: items.slice((page - 1) * pageSize, page * pageSize),
    totalCount: items.length,
    page,
    pageSize,
    totalPages,
    hasNextPage: page < totalPages,
    hasPreviousPage: page > 1,
  });
};

const projectHandlers = [
  http.get(url('/projects/stats'), () =>
    HttpResponse.json({ stats: [{ status: 'Total', count: db.projects.length }] })),
  http.get(url('/projects'), ({ request }) => {
    const params = new URL(request.url).searchParams;
    const key: keyof IProject = params.get('orderBy') === 'projectName' ? 'projectName' : 'createdAt';
    const direction = params.get('order') === '1' ? 1 : -1;
    const projects = db.projects
      .filter((project) => matches(project.projectName, params.get('searchTerm')))
      .sort((a, b) => a[key].localeCompare(b[key]) * direction);
    return paginate(projects, params);
  }),
  http.post<never, ICreateProject>(url('/projects'), async ({ request }) => {
    const { projectName, projectDescription = null } = await request.json();
    const id = Math.max(0, ...db.projects.map((project) => project.id)) + 1;
    db.projects.push({ id, projectName, projectDescription, createdAt: new Date().toISOString() });
    return HttpResponse.json(id, { status: 201 });
  }),
  http.get<{ id: string }>(url('/projects/:id'), ({ params }) => {
    const project = db.projects.find(({ id }) => id === Number(params.id));
    return project ? HttpResponse.json(project) : notFound();
  }),
  http.put<{ id: string }, ICreateProject>(url('/projects/:id'), async ({ params, request }) => {
    const { projectName, projectDescription = null } = await request.json();
    db.projects = db.projects.map((project) =>
      project.id === Number(params.id) ? { ...project, projectName, projectDescription } : project);
    return noContent();
  }),
  http.delete<{ id: string }>(url('/projects/:id'), ({ params }) => {
    db.projects = db.projects.filter(({ id }) => id !== Number(params.id));
    db.tasks = db.tasks.filter(({ projectId }) => projectId !== Number(params.id));
    return noContent();
  }),
];

const taskHandlers = [
  http.get(url('/tasks/stats'), () =>
    HttpResponse.json({
      stats: ['Open', 'Done'].map((status) => ({
        status,
        count: db.tasks.filter((task) => task.status === status).length,
      })),
    })),
  http.get(url('/tasks'), ({ request }) => {
    const params = new URL(request.url).searchParams;
    return paginate(
      db.tasks.filter((task) =>
        task.projectId === Number(params.get('projectId')) && matches(task.taskName, params.get('searchTerm'))),
      params,
    );
  }),
  http.get<{ id: string }>(url('/tasks/:id'), ({ params }) => {
    const task = db.tasks.find(({ id }) => id === Number(params.id));
    return task ? HttpResponse.json(task) : notFound();
  }),
  http.put<{ id: string }, { status: TaskStatus }>(url('/tasks/:id/status'), async ({ params, request }) => {
    const { status } = await request.json();
    db.tasks = db.tasks.map((task) => (task.id === Number(params.id) ? { ...task, status } : task));
    return noContent();
  }),
];

const userHandlers = [
  http.get(url('/user-management/users/me'), () => HttpResponse.json(db.user)),
  http.put<never, IUpdateCurrentUserRequest>(url('/user-management/users/me'), async ({ request }) => {
    db.user = { ...db.user, ...(await request.json()) };
    return noContent();
  }),
  http.get(url('/user-management/users/me/profile-picture'), () =>
    db.profilePicture ? new HttpResponse(db.profilePicture) : notFound()),
  http.post(url('/user-management/users/me/profile-picture'), async ({ request }) => {
    db.profilePicture = (await request.formData()).get('profilePicture') as File;
    db.user = { ...db.user, profilePictureUrl: 'profile-picture' };
    return HttpResponse.json(db.user.profilePictureUrl);
  }),
  http.delete(url('/user-management/users/me/profile-picture'), () => {
    db.profilePicture = null;
    db.user = { ...db.user, profilePictureUrl: undefined };
    return noContent();
  }),
];

const notificationHandlers = [
  http.get(url('/notification/notifications/me/unread-count'), () =>
    HttpResponse.json({ unreadCount: db.notifications.filter(({ isRead }) => !isRead).length })),
  http.get(url('/notification/notifications/me'), ({ request }) => {
    const params = new URL(request.url).searchParams;
    return paginate(
      db.notifications.filter(({ isRead }) => params.get('unreadOnly') !== 'true' || !isRead),
      params,
    );
  }),
  http.patch(url('/notification/notifications/me/read'), () => {
    db.notifications = db.notifications.map((notification) => ({ ...notification, isRead: true }));
    return noContent();
  }),
  http.patch<{ id: string }>(url('/notification/notifications/:id/read'), ({ params }) => {
    db.notifications = db.notifications.map((notification) =>
      notification.id === params.id ? { ...notification, isRead: true } : notification);
    return noContent();
  }),
];

const searchHandlers = [
  http.get(url('/search/global'), ({ request }) => {
    const params = new URL(request.url).searchParams;
    const types = params.getAll('entityTypes');
    const results = [
      ...db.projects.map((project) => ({
        id: `project-${project.id}`,
        entityType: 'project',
        title: project.projectName,
        description: project.projectDescription ?? '',
        deepLink: `/services/projects/${project.id}`,
        status: 'Active',
        timestamp: project.createdAt,
      })),
      ...db.tasks.map((task) => ({
        id: `task-${task.id}`,
        entityType: 'task',
        title: task.taskName,
        description: task.taskDescription ?? '',
        deepLink: `/services/projects/${task.projectId}/tasks/${task.id}`,
        status: task.status,
        timestamp: task.createdAt,
      })),
    ];
    return HttpResponse.json(
      results
        .filter(({ entityType }) => types.length === 0 || types.includes(entityType))
        .filter(({ title }) => matches(title, params.get('searchTerm')))
        .slice(0, Number(params.get('size') ?? 20)),
    );
  }),
];

export const handlers = [
  ...projectHandlers,
  ...taskHandlers,
  ...userHandlers,
  ...notificationHandlers,
  ...searchHandlers,
];
