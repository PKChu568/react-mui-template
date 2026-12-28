import { api } from '../Functions/BaseApi';
import { SERVICE_TAG_TYPES } from '@/Constants/ServiceTagTypes';
import type {
    IBook,
    IBookListResponse,
    ICreateBook,
    IUpdateBook,
    IBookStats,
} from './Interfaces';


const controller = '/books';

export const BooksApi = api.injectEndpoints({
    endpoints: (build) => ({
        // Get paginated list of books
        getBooks: build.query<
            IBookListResponse,
            { page?: number; pageSize?: number; searchTerm?: string; orderBy?: string; order?: 1 | 0 }
        >({
            query: ({ page = 1, pageSize = 10, searchTerm, orderBy, order }) => ({
                url: controller,
                params: { page, pageSize, searchTerm, orderBy, order }
            }),
            providesTags: (result) =>
                result
                    ? [
                        { type: SERVICE_TAG_TYPES.BOOKS, id: 'LIST' },
                        ...result.items.map((item) => ({ type: SERVICE_TAG_TYPES.BOOKS, id: item.id })),
                    ]
                    : [{ type: SERVICE_TAG_TYPES.BOOKS, id: 'LIST' }],
        }),

        // Get single book by ID
        getBook: build.query<IBook, { id: number }>({
            query: ({ id }) => `${controller}/${id}`,
            providesTags: (_result, _error, { id }) => [{ type: SERVICE_TAG_TYPES.BOOKS, id }],
        }),

        // Create new book
        createBook: build.mutation<number, ICreateBook>({
            query: (body) => ({
                url: controller,
                method: 'POST',
                body,
            }),
            invalidatesTags: [
                { type: SERVICE_TAG_TYPES.BOOKS, id: 'LIST' },
                { type: SERVICE_TAG_TYPES.BOOKS, id: 'STATS' },
            ],
        }),

        // Update existing book
        updateBook: build.mutation<void, IUpdateBook>({
            query: ({ id, ...body }) => ({
                url: `${controller}/${id}`,
                method: 'PUT',
                body: { id, ...body },
            }),
            invalidatesTags: (_result, _error, { id }) => [
                { type: SERVICE_TAG_TYPES.BOOKS, id },
                { type: SERVICE_TAG_TYPES.BOOKS, id: 'LIST' },
            ],
        }),

        // Delete book (soft delete)
        deleteBook: build.mutation<void, { id: number }>({
            query: ({ id }) => ({
                url: `${controller}/${id}`,
                method: 'DELETE',
            }),
            invalidatesTags: [
                { type: SERVICE_TAG_TYPES.BOOKS, id: 'LIST' },
                { type: SERVICE_TAG_TYPES.BOOKS, id: 'STATS' },
            ],
        }),

        // Get book counts by status
        getBookStats: build.query<IBookStats, void>({
            query: () => `${controller}/stats`,
            providesTags: [{ type: SERVICE_TAG_TYPES.BOOKS, id: 'STATS' }],
        }),
    }),
});

export const {
    useGetBooksQuery,
    useGetBookQuery,
    useGetBookStatsQuery,
    useCreateBookMutation,
    useUpdateBookMutation,
    useDeleteBookMutation,
} = BooksApi;
