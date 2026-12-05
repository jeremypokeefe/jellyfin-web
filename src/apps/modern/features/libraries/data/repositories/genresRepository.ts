import type { Api } from '@jellyfin/sdk/lib/api';
import type { GenreApiGetGenresRequest } from '@jellyfin/sdk/lib/generated-client/api/genre-api';
import { getGenreApi } from '@jellyfin/sdk/lib/utils/api/genre-api';
import type { AxiosRequestConfig } from 'axios';

import type { ItemDtoQueryResult } from 'types/base/models/item-dto-query-result';

export async function fetchGenres(
    api: Api,
    params: GenreApiGetGenresRequest,
    options?: AxiosRequestConfig
) {
    const response = await getGenreApi(api).getGenres(params, options);
    return response.data as ItemDtoQueryResult;
}
