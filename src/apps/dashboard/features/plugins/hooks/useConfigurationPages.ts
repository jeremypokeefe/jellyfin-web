import type { Api } from '@jellyfin/sdk';
import type { PluginApiGetConfigurationPagesRequest } from '@jellyfin/sdk/lib/generated-client/api/plugin-api';
import { queryOptions, useQuery } from '@tanstack/react-query';

import { useApi } from 'hooks/useApi';
import { assertApi } from 'platform/api/assertApi';

import * as pluginsRepository from '../data/repositories/pluginsRepository';

import { QueryKey } from './queryKeys';

const getConfigurationPagesQuery = (
    api?: Api,
    params?: PluginApiGetConfigurationPagesRequest
) => queryOptions({
    queryKey: [ QueryKey.ConfigurationPages, params?.enableInMainMenu ],
    queryFn: ({ signal }) => pluginsRepository.getConfigurationPages(assertApi(api), params, { signal }),
    enabled: !!api
});

export const useConfigurationPages = (
    params?: PluginApiGetConfigurationPagesRequest
) => {
    const { api } = useApi();
    return useQuery(getConfigurationPagesQuery(api, params));
};
