import type { IPaginatedResponse } from '@/Common/Interfaces/IPaginatedResponse';

export interface IBook {
    id: number;
    bookName: string;
    bookDescription: string | null;
    createdAt: string;
}

export type IBookListItem = IBook;

export type IBookListResponse = IPaginatedResponse<IBookListItem>;

export interface ICreateBook {
    bookName: string;
    bookDescription?: string | null;
}

export interface IUpdateBook extends ICreateBook {
    id: number;
}

export interface IBookStats {
    stats: { status: string; count: number }[];
}
