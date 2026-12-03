import type { PluginApiInstallPackageRequest } from '@jellyfin/sdk/lib/generated-client/api/plugin-api';
import { useMutation } from '@tanstack/react-query';

import { useApi } from 'hooks/useApi';
import { assertApi } from 'platform/api/assertApi';
import { queryClient } from 'utils/query/queryClient';

import * as pluginsRepository from '../data/repositories/pluginsRepository';

import { QueryKey } from './queryKeys';

export const useInstallPackage = () => {
    const { api } = useApi();
    return useMutation({
        mutationFn: (params: PluginApiInstallPackageRequest) => (
            pluginsRepository.installPackage(assertApi(api), params)
        ),
        onSuccess: () => {
            void queryClient.invalidateQueries({ queryKey: [ QueryKey.ConfigurationPages ] });
            void queryClient.invalidateQueries({ queryKey: [ QueryKey.Plugins ] });
        }
    });
};
