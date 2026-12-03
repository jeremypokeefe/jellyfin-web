import type { Api } from '@jellyfin/sdk';
import { queryOptions, useQuery } from '@tanstack/react-query';

import { useApi } from 'hooks/useApi';
import { assertApi } from 'platform/api/assertApi';

import * as pluginsRepository from '../data/repositories/pluginsRepository';

import { QueryKey } from './queryKeys';

export const getPackagesQuery = (api?: Api) => queryOptions({
    queryKey: [ QueryKey.Packages ],
    queryFn: ({ signal }) => pluginsRepository.getPackages(assertApi(api), { signal }),
    enabled: !!api,
    staleTime: 15 * 60 * 1000
});

export const usePackages = () => {
    const { api } = useApi();
    return useQuery(getPackagesQuery(api));
};
