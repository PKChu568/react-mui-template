import { api } from '../Functions/BaseApi';
import { SERVICE_TAG_TYPES } from '@/Constants/ServiceTagTypes';
import type {
    IProject,
    IProjectListResponse,
    ICreateProject,
    IUpdateProject,
    IProjectStats,
} from './Interfaces';


const controller = '/projects';

export const ProjectsApi = api.injectEndpoints({
    endpoints: (build) => ({
        // Get paginated list of projects
        getProjects: build.query<
            IProjectListResponse,
            { page?: number; pageSize?: number; searchTerm?: string; orderBy?: string; order?: 1 | 0 }
        >({
            query: ({ page = 1, pageSize = 10, searchTerm, orderBy, order }) => ({
                url: controller,
                params: { page, pageSize, searchTerm, orderBy, order }
            }),
            providesTags: (result) =>
                result
                    ? [
                        { type: SERVICE_TAG_TYPES.PROJECTS, id: 'LIST' },
                        ...result.items.map((item) => ({ type: SERVICE_TAG_TYPES.PROJECTS, id: item.id })),
                    ]
                    : [{ type: SERVICE_TAG_TYPES.PROJECTS, id: 'LIST' }],
        }),

        // Get single project by ID
        getProject: build.query<IProject, { id: number }>({
            query: ({ id }) => `${controller}/${id}`,
            providesTags: (_result, _error, { id }) => [{ type: SERVICE_TAG_TYPES.PROJECTS, id }],
        }),

        // Create new project
        createProject: build.mutation<number, ICreateProject>({
            query: (body) => ({
                url: controller,
                method: 'POST',
                body,
            }),
            invalidatesTags: [
                { type: SERVICE_TAG_TYPES.PROJECTS, id: 'LIST' },
                { type: SERVICE_TAG_TYPES.PROJECTS, id: 'STATS' },
            ],
        }),

        // Update existing project
        updateProject: build.mutation<void, IUpdateProject>({
            query: ({ id, ...body }) => ({
                url: `${controller}/${id}`,
                method: 'PUT',
                body: { id, ...body },
            }),
            invalidatesTags: (_result, _error, { id }) => [
                { type: SERVICE_TAG_TYPES.PROJECTS, id },
                { type: SERVICE_TAG_TYPES.PROJECTS, id: 'LIST' },
            ],
        }),

        // Delete project (soft delete)
        deleteProject: build.mutation<void, { id: number }>({
            query: ({ id }) => ({
                url: `${controller}/${id}`,
                method: 'DELETE',
            }),
            invalidatesTags: [
                { type: SERVICE_TAG_TYPES.PROJECTS, id: 'LIST' },
                { type: SERVICE_TAG_TYPES.PROJECTS, id: 'STATS' },
            ],
        }),

        // Get project counts by status
        getProjectStats: build.query<IProjectStats, void>({
            query: () => `${controller}/stats`,
            providesTags: [{ type: SERVICE_TAG_TYPES.PROJECTS, id: 'STATS' }],
        }),
    }),
});

export const {
    useGetProjectsQuery,
    useGetProjectQuery,
    useGetProjectStatsQuery,
    useCreateProjectMutation,
    useUpdateProjectMutation,
    useDeleteProjectMutation,
} = ProjectsApi;
