import type { Api } from '@jellyfin/sdk';
import { queryOptions, useQuery } from '@tanstack/react-query';

import { useApi } from 'hooks/useApi';
import { assertApi } from 'platform/api/assertApi';

import * as backupsService from '../data/services/backupsService';

import { QUERY_KEY } from './queryKeys';

const getBackupsQuery = (api?: Api) => queryOptions({
    queryKey: [ QUERY_KEY ],
    queryFn: ({ signal }) => backupsService.listBackupsSorted(assertApi(api), { signal }),
    enabled: !!api
});

export const useBackups = () => {
    const { api } = useApi();
    return useQuery(getBackupsQuery(api));
};
