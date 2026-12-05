import type { Api } from '@jellyfin/sdk';
import { queryOptions, useQuery } from '@tanstack/react-query';

import { useApi } from 'hooks/useApi';
import { assertApi } from 'platform/api/assertApi';

import * as pluginsRepository from '../data/repositories/pluginsRepository';

import { QueryKey } from './queryKeys';

const getPluginsQuery = (api?: Api) => queryOptions({
    queryKey: [ QueryKey.Plugins ],
    queryFn: ({ signal }) => pluginsRepository.getPlugins(assertApi(api), { signal }),
    enabled: !!api
});

export const usePlugins = () => {
    const { api } = useApi();
    return useQuery(getPluginsQuery(api));
};

export { getPluginsQuery };
