import { http, HttpResponse } from 'msw';
import { ENV } from '@/Constants/Env';
import type { ICreateBook, IBook } from '@/Services/Books/Interfaces';
import type { ChapterStatus } from '@/Services/Chapters/Interfaces';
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

const bookHandlers = [
  http.get(url('/books/stats'), () =>
    HttpResponse.json({ stats: [{ status: 'Total', count: db.books.length }] })),
  http.get(url('/books'), ({ request }) => {
    const params = new URL(request.url).searchParams;
    const key: keyof IBook = params.get('orderBy') === 'bookName' ? 'bookName' : 'createdAt';
    const direction = params.get('order') === '1' ? 1 : -1;
    const books = db.books
      .filter((book) => matches(book.bookName, params.get('searchTerm')))
      .sort((a, b) => a[key].localeCompare(b[key]) * direction);
    return paginate(books, params);
  }),
  http.post<never, ICreateBook>(url('/books'), async ({ request }) => {
    const { bookName, bookDescription = null } = await request.json();
    const id = Math.max(0, ...db.books.map((book) => book.id)) + 1;
    db.books.push({ id, bookName, bookDescription, createdAt: new Date().toISOString() });
    return HttpResponse.json(id, { status: 201 });
  }),
  http.get<{ id: string }>(url('/books/:id'), ({ params }) => {
    const book = db.books.find(({ id }) => id === Number(params.id));
    return book ? HttpResponse.json(book) : notFound();
  }),
  http.put<{ id: string }, ICreateBook>(url('/books/:id'), async ({ params, request }) => {
    const { bookName, bookDescription = null } = await request.json();
    db.books = db.books.map((book) =>
      book.id === Number(params.id) ? { ...book, bookName, bookDescription } : book);
    return noContent();
  }),
  http.delete<{ id: string }>(url('/books/:id'), ({ params }) => {
    db.books = db.books.filter(({ id }) => id !== Number(params.id));
    db.chapters = db.chapters.filter(({ bookId }) => bookId !== Number(params.id));
    return noContent();
  }),
];

const chapterHandlers = [
  http.get(url('/chapters/stats'), () =>
    HttpResponse.json({
      stats: ['Unread', 'Read'].map((status) => ({
        status,
        count: db.chapters.filter((chapter) => chapter.status === status).length,
      })),
    })),
  http.get(url('/chapters'), ({ request }) => {
    const params = new URL(request.url).searchParams;
    return paginate(
      db.chapters.filter((chapter) =>
        chapter.bookId === Number(params.get('bookId')) && matches(chapter.chapterName, params.get('searchTerm'))),
      params,
    );
  }),
  http.get<{ id: string }>(url('/chapters/:id'), ({ params }) => {
    const chapter = db.chapters.find(({ id }) => id === Number(params.id));
    return chapter ? HttpResponse.json(chapter) : notFound();
  }),
  http.put<{ id: string }, { status: ChapterStatus }>(url('/chapters/:id/status'), async ({ params, request }) => {
    const { status } = await request.json();
    db.chapters = db.chapters.map((chapter) => (chapter.id === Number(params.id) ? { ...chapter, status } : chapter));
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
      ...db.books.map((book) => ({
        id: `book-${book.id}`,
        entityType: 'book',
        title: book.bookName,
        description: book.bookDescription ?? '',
        deepLink: `/library/books/${book.id}`,
        status: 'Active',
        timestamp: book.createdAt,
      })),
      ...db.chapters.map((chapter) => ({
        id: `chapter-${chapter.id}`,
        entityType: 'chapter',
        title: chapter.chapterName,
        description: chapter.chapterDescription ?? '',
        deepLink: `/library/books/${chapter.bookId}/chapters/${chapter.id}`,
        status: chapter.status,
        timestamp: chapter.createdAt,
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
  ...bookHandlers,
  ...chapterHandlers,
  ...userHandlers,
  ...notificationHandlers,
  ...searchHandlers,
];
