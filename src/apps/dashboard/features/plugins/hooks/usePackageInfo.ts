import type { Api } from '@jellyfin/sdk';
import type { PluginApiGetPackageInfoRequest } from '@jellyfin/sdk/lib/generated-client/api/plugin-api';
import { queryOptions, useQuery } from '@tanstack/react-query';

import { useApi } from 'hooks/useApi';
import { assertApi } from 'platform/api/assertApi';

import * as pluginsService from '../data/services/pluginsService';

import { QueryKey } from './queryKeys';

const getPackageInfoQuery = (
    api: Api | undefined,
    params?: PluginApiGetPackageInfoRequest
) => queryOptions({
    retry: false,
    queryKey: [ QueryKey.Packages, params?.name, params?.assemblyGuid ],
    queryFn: ({ signal }) => pluginsService.resolvePackageInfo(assertApi(api), params!, { signal }),
    enabled: !!params && !!api && !!params.name
});

export const usePackageInfo = (
    params?: PluginApiGetPackageInfoRequest
) => {
    const { api } = useApi();
    return useQuery(getPackageInfoQuery(api, params));
};
