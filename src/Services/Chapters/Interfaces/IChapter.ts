import type { IPaginatedResponse } from '@/Common/Interfaces/IPaginatedResponse';

export type ChapterStatus = 'Unread' | 'Read';

export interface IChapter {
    id: number;
    bookId: number;
    chapterName: string;
    chapterDescription: string | null;
    status: ChapterStatus;
    createdAt: string;
}

export type IChapterListResponse = IPaginatedResponse<IChapter>;

export interface IChapterStats {
    stats: { status: string; count: number }[];
}
