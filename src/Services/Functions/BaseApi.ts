import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { getAccessToken } from '@/Authentication/Utils/TokenUtils';
import { ENV } from '@/Constants/Env';
import { SERVICE_TAG_TYPES } from '@/Constants/ServiceTagTypes';

/**
 * Base RTK Query API used by the application. Each service adds its own
 * endpoints with injectEndpoints. The login token is attached when there is one.
 */
export const api = createApi({
  baseQuery: fetchBaseQuery({
    baseUrl: ENV.baseUrl,
    // Content-Type is left to fetchBaseQuery, so file uploads work too
    prepareHeaders: async (headers) => {
      const token = await getAccessToken();
      if (token) headers.set('Authorization', `Bearer ${token}`);
      return headers;
    },
  }),
  tagTypes: Object.values(SERVICE_TAG_TYPES),
  endpoints: () => ({}),
});

export default api;
