import type { Api } from '@jellyfin/sdk/lib/api';
import type { GenreApiGetGenresRequest } from '@jellyfin/sdk/lib/generated-client/api/genre-api';
import type { BaseItemKind } from '@jellyfin/sdk/lib/generated-client/models/base-item-kind';
import { ItemSortBy } from '@jellyfin/sdk/lib/generated-client/models/item-sort-by';
import { SortOrder } from '@jellyfin/sdk/lib/generated-client/models/sort-order';
import type { AxiosRequestConfig } from 'axios';

import type { ParentId } from 'types/library';

import * as genresRepository from '../repositories/genresRepository';

export const GENRES_PAGE_SIZE = 10;

export interface GenresParams {
    parentId?: ParentId;
    includeItemTypes?: BaseItemKind[];
    /** Filter by the first letter of the genre name; '#' matches everything sorting before 'A'. */
    alphabet?: string | null;
    userId?: string;
}

export function buildGenresRequest(
    params: GenresParams,
    pageParam: number
): GenreApiGetGenresRequest {
    return {
        userId: params.userId,
        includeItemTypes: params.includeItemTypes,
        parentId: params.parentId ?? undefined,
        sortBy: [ItemSortBy.SortName],
        sortOrder: [SortOrder.Ascending],
        nameLessThan: params.alphabet === '#' ? 'A' : undefined,
        nameStartsWith: params.alphabet === '#' ? undefined : (params.alphabet ?? undefined),
        enableTotalRecordCount: false,
        startIndex: pageParam * GENRES_PAGE_SIZE,
        limit: GENRES_PAGE_SIZE
    };
}

export function getNextGenresPageParam(
    lastPageLength: number,
    pageCount: number
): number | undefined {
    return lastPageLength < GENRES_PAGE_SIZE ? undefined : pageCount;
}

export async function getGenresPage(
    api: Api,
    params: GenresParams,
    pageParam: number,
    options?: AxiosRequestConfig
) {
    return genresRepository.fetchGenres(
        api,
        buildGenresRequest(params, pageParam),
        options
    );
}
