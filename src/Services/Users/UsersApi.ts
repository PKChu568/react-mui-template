import { api } from '../Functions/BaseApi';
import { SERVICE_TAG_TYPES } from '@/Constants/ServiceTagTypes';
import type { ICurrentUserDto, IUpdateCurrentUserRequest } from './Interfaces';


const controller = '/user-management/users';

export const UsersApi = api.injectEndpoints({
  endpoints: (build) => ({
    getCurrentUser: build.query<ICurrentUserDto, void>({
      query: () => `${controller}/me`,
      providesTags: [{ type: SERVICE_TAG_TYPES.USERS, id: 'CURRENT' }],
    }),

    updateCurrentUser: build.mutation<void, IUpdateCurrentUserRequest>({
      query: (userData) => ({
        url: `${controller}/me`,
        method: 'PUT',
        body: userData,
      }),
      invalidatesTags: [{ type: SERVICE_TAG_TYPES.USERS, id: 'CURRENT' }],
    }),

    updateCurrentUserProfilePicture: build.mutation<string, File>({
      query: (file) => {
        const formData = new FormData();
        formData.append('profilePicture', file);

        return {
          url: `${controller}/me/profile-picture`,
          method: 'POST',
          body: formData,
        };
      },
      invalidatesTags: [
        { type: SERVICE_TAG_TYPES.USERS, id: 'CURRENT' },
        { type: SERVICE_TAG_TYPES.USERS, id: 'PROFILE_PICTURE' },
      ],
    }),

    getCurrentUserProfilePicture: build.query<Blob, void>({
      query: () => ({
        url: `${controller}/me/profile-picture`,
        params: { t: Date.now() },
        responseHandler: async (response) => {
          return await response.blob();
        },
      }),
      providesTags: [{ type: SERVICE_TAG_TYPES.USERS, id: 'PROFILE_PICTURE' }],
    }),

    deleteCurrentUserProfilePicture: build.mutation<void, void>({
      query: () => ({
        url: `${controller}/me/profile-picture`,
        method: 'DELETE',
      }),
      invalidatesTags: [
        { type: SERVICE_TAG_TYPES.USERS, id: 'CURRENT' },
        { type: SERVICE_TAG_TYPES.USERS, id: 'PROFILE_PICTURE' },
      ],
    }),
  }),
});

export const {
  useGetCurrentUserQuery,
  useUpdateCurrentUserMutation,
  useUpdateCurrentUserProfilePictureMutation,
  useGetCurrentUserProfilePictureQuery,
  useDeleteCurrentUserProfilePictureMutation,
} = UsersApi;
