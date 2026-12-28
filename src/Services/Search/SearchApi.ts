import { api } from '../Functions/BaseApi';
import { SERVICE_TAG_TYPES } from '@/Constants/ServiceTagTypes';
import type { IGlobalSearchResult, IGlobalSearchRequest } from './IGlobalSearchResult';

const controller = '/search';

export const SearchApi = api.injectEndpoints({
    endpoints: (build) => ({
        // Global search endpoint
        getGlobalSearch: build.query<IGlobalSearchResult[], IGlobalSearchRequest>({
            query: ({ searchTerm, entityTypes, size }) => {
                const params = new URLSearchParams();
                params.append('searchTerm', searchTerm);

                if (entityTypes && entityTypes.length > 0) {
                    entityTypes.forEach((type) => params.append('entityTypes', type));
                }

                params.append('size', (size ?? 20).toString());

                return {
                    url: `${controller}/global?${params.toString()}`,
                };
            },
            providesTags: [{ type: SERVICE_TAG_TYPES.SEARCH, id: 'GLOBAL' }],
        }),
    }),
});

export const {
    useGetGlobalSearchQuery,
    useLazyGetGlobalSearchQuery,
} = SearchApi;
