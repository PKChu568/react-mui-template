import type { IPaginatedResponse } from '@/Common/Interfaces/IPaginatedResponse';

export type TaskStatus = 'Open' | 'Done';

export interface ITask {
    id: number;
    projectId: number;
    taskName: string;
    taskDescription: string | null;
    status: TaskStatus;
    createdAt: string;
}

export type ITaskListResponse = IPaginatedResponse<ITask>;

export interface ITaskStats {
    stats: { status: string; count: number }[];
}
