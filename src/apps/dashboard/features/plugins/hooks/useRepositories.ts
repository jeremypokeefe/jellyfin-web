import type { Api } from '@jellyfin/sdk';
import { queryOptions, useQuery } from '@tanstack/react-query';

import { useApi } from 'hooks/useApi';
import { assertApi } from 'platform/api/assertApi';

import * as pluginsRepository from '../data/repositories/pluginsRepository';

import { QueryKey } from './queryKeys';

const getRepositoriesQuery = (api?: Api) => queryOptions({
    queryKey: [ QueryKey.Repositories ],
    queryFn: ({ signal }) => pluginsRepository.getRepositories(assertApi(api), { signal }),
    enabled: !!api
});

export const useRepositories = () => {
    const { api } = useApi();
    return useQuery(getRepositoriesQuery(api));
};
