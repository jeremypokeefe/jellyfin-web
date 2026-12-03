import { useMemo } from 'react';

import { useApi } from 'hooks/useApi';

import * as pluginsService from '../data/services/pluginsService';

import { useConfigurationPages } from './useConfigurationPages';
import { usePackages } from './usePackages';
import { usePlugins } from './usePlugins';

export const usePluginDetails = () => {
    const { api } = useApi();

    const {
        data: configurationPages,
        isError: isConfigurationPagesError,
        isPending: isConfigurationPagesPending
    } = useConfigurationPages();

    const {
        data: packages,
        isError: isPackagesError,
        isPending: isPackagesPending
    } = usePackages();

    const {
        data: plugins,
        isError: isPluginsError,
        isPending: isPluginsPending
    } = usePlugins();

    const pluginDetails = useMemo(() => {
        if (isPackagesPending || isPluginsPending) {
            return [];
        }
        return pluginsService.buildPluginDetailsList(
            api,
            configurationPages,
            packages,
            plugins
        );
    }, [
        api,
        configurationPages,
        isPluginsPending,
        isPackagesPending,
        packages,
        plugins
    ]);

    return {
        data: pluginDetails,
        isError: isConfigurationPagesError || isPackagesError || isPluginsError,
        isPending: isConfigurationPagesPending || isPackagesPending || isPluginsPending
    };
};
