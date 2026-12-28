import type { IPaginatedResponse } from '@/Common/Interfaces/IPaginatedResponse';

export interface IProject {
    id: number;
    projectName: string;
    projectDescription: string | null;
    createdAt: string;
}

export type IProjectListItem = IProject;

export type IProjectListResponse = IPaginatedResponse<IProjectListItem>;

export interface ICreateProject {
    projectName: string;
    projectDescription?: string | null;
}

export interface IUpdateProject extends ICreateProject {
    id: number;
}

export interface IProjectStats {
    stats: { status: string; count: number }[];
}
