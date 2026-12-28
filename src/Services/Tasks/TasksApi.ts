import { api } from '../Functions/BaseApi';
import { SERVICE_TAG_TYPES } from '@/Constants/ServiceTagTypes';
import type { ITask, ITaskListResponse, ITaskStats, TaskStatus } from './Interfaces';

const controller = '/tasks';

export const TasksApi = api.injectEndpoints({
    endpoints: (build) => ({
        // Get paginated list of a project's tasks
        getTasks: build.query<
            ITaskListResponse,
            { projectId: number; page?: number; pageSize?: number; searchTerm?: string }
        >({
            query: ({ projectId, page = 1, pageSize = 10, searchTerm }) => ({
                url: controller,
                params: { projectId, page, pageSize, searchTerm },
            }),
            providesTags: [{ type: SERVICE_TAG_TYPES.TASKS, id: 'LIST' }],
        }),

        // Get single task by ID
        getTask: build.query<ITask, { id: number }>({
            query: ({ id }) => `${controller}/${id}`,
            providesTags: (_result, _error, { id }) => [{ type: SERVICE_TAG_TYPES.TASKS, id }],
        }),

        // Get task counts by status
        getTaskStats: build.query<ITaskStats, void>({
            query: () => `${controller}/stats`,
            // Deleting a project deletes its tasks, so project changes count too
            providesTags: [
                { type: SERVICE_TAG_TYPES.TASKS, id: 'LIST' },
                { type: SERVICE_TAG_TYPES.PROJECTS, id: 'STATS' },
            ],
        }),

        // Change a task's status
        updateTaskStatus: build.mutation<void, { id: number; status: TaskStatus }>({
            query: ({ id, status }) => ({
                url: `${controller}/${id}/status`,
                method: 'PUT',
                body: { status },
            }),
            invalidatesTags: (_result, _error, { id }) => [
                { type: SERVICE_TAG_TYPES.TASKS, id },
                { type: SERVICE_TAG_TYPES.TASKS, id: 'LIST' },
            ],
        }),
    }),
});

export const {
    useGetTasksQuery,
    useGetTaskQuery,
    useGetTaskStatsQuery,
    useUpdateTaskStatusMutation,
} = TasksApi;
