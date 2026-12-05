import type { Api } from '@jellyfin/sdk/lib/api';
import { infiniteQueryOptions, useInfiniteQuery } from '@tanstack/react-query';
import type { AxiosRequestConfig } from 'axios';

import { useApi } from 'hooks/useApi';
import { assertApi } from 'platform/api/assertApi';

import * as genresService from '../data/services/genresService';
import type { GenresParams } from '../data/services/genresService';

export { GENRES_PAGE_SIZE } from '../data/services/genresService';
export type { GenresParams } from '../data/services/genresService';

export const getGenresQuery = (
    api?: Api,
    params: GenresParams = {}
) => infiniteQueryOptions({
    queryKey: ['Genres', params.parentId, params.includeItemTypes, params.alphabet],
    queryFn: ({ pageParam, signal }) => genresService.getGenresPage(
        assertApi(api),
        params,
        pageParam,
        { signal } as AxiosRequestConfig
    ),
    initialPageParam: 0,
    getNextPageParam: (lastPage, allPages) => genresService.getNextGenresPageParam(
        lastPage?.Items?.length ?? 0,
        allPages.length
    ),
    enabled: !!api && !!params.userId && !!params.parentId
});

export const useGenres = (params?: GenresParams) => {
    const { api, user } = useApi();
    return useInfiniteQuery(getGenresQuery(
        api,
        {
            ...params,
            userId: params?.userId || user?.Id
        }
    ));
};
