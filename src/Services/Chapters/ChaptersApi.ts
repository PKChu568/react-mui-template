import { api } from '../Functions/BaseApi';
import { SERVICE_TAG_TYPES } from '@/Constants/ServiceTagTypes';
import type { IChapter, IChapterListResponse, IChapterStats, ChapterStatus } from './Interfaces';

const controller = '/chapters';

export const ChaptersApi = api.injectEndpoints({
    endpoints: (build) => ({
        // Get paginated list of a book's chapters
        getChapters: build.query<
            IChapterListResponse,
            { bookId: number; page?: number; pageSize?: number; searchTerm?: string }
        >({
            query: ({ bookId, page = 1, pageSize = 10, searchTerm }) => ({
                url: controller,
                params: { bookId, page, pageSize, searchTerm },
            }),
            providesTags: [{ type: SERVICE_TAG_TYPES.CHAPTERS, id: 'LIST' }],
        }),

        // Get single chapter by ID
        getChapter: build.query<IChapter, { id: number }>({
            query: ({ id }) => `${controller}/${id}`,
            providesTags: (_result, _error, { id }) => [{ type: SERVICE_TAG_TYPES.CHAPTERS, id }],
        }),

        // Get chapter counts by status
        getChapterStats: build.query<IChapterStats, void>({
            query: () => `${controller}/stats`,
            // Deleting a book deletes its chapters, so book changes count too
            providesTags: [
                { type: SERVICE_TAG_TYPES.CHAPTERS, id: 'LIST' },
                { type: SERVICE_TAG_TYPES.BOOKS, id: 'STATS' },
            ],
        }),

        // Change a chapter's status
        updateChapterStatus: build.mutation<void, { id: number; status: ChapterStatus }>({
            query: ({ id, status }) => ({
                url: `${controller}/${id}/status`,
                method: 'PUT',
                body: { status },
            }),
            invalidatesTags: (_result, _error, { id }) => [
                { type: SERVICE_TAG_TYPES.CHAPTERS, id },
                { type: SERVICE_TAG_TYPES.CHAPTERS, id: 'LIST' },
            ],
        }),
    }),
});

export const {
    useGetChaptersQuery,
    useGetChapterQuery,
    useGetChapterStatsQuery,
    useUpdateChapterStatusMutation,
} = ChaptersApi;
