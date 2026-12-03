import type { Api } from '@jellyfin/sdk';
import type { PluginApiGetPackageInfoRequest } from '@jellyfin/sdk/lib/generated-client/api/plugin-api';
import type { ConfigurationPageInfo } from '@jellyfin/sdk/lib/generated-client/models/configuration-page-info';
import type { PackageInfo } from '@jellyfin/sdk/lib/generated-client/models/package-info';
import { PluginStatus as PluginStatusEnum } from '@jellyfin/sdk/lib/generated-client/models/plugin-status';
import type { PluginInfo } from '@jellyfin/sdk/lib/generated-client/models/plugin-info';
import type { AxiosRequestConfig } from 'axios';

import { findBestConfigurationPage } from '../../utils/configurationPage';
import { findBestPluginInfo } from '../../utils/pluginInfo';
import { PluginCategory } from '../../constants/pluginCategory';
import type { PluginDetails } from '../../types/PluginDetails';

import * as pluginsRepository from '../repositories/pluginsRepository';

export async function resolvePackageInfo(
    api: Api,
    params: PluginApiGetPackageInfoRequest,
    options?: AxiosRequestConfig
) {
    if (params.assemblyGuid) {
        const packages = await pluginsRepository.getPackages(api, options);
        const pkg = packages.find((v) => v.guid === params.assemblyGuid);
        if (pkg) {
            return pkg;
        }
    }
    return pluginsRepository.getPackageInfo(api, params, options);
}

export function buildPluginDetailsList(
    api: Api | undefined,
    configurationPages: ConfigurationPageInfo[] | undefined,
    packages: PackageInfo[] | undefined,
    plugins: PluginInfo[] | undefined
): PluginDetails[] {
    const pluginIds = new Set<string>();
    packages?.forEach(({ guid }) => {
        if (guid) pluginIds.add(guid);
    });
    plugins?.forEach(({ Id }) => {
        if (Id) pluginIds.add(Id);
    });

    return Array.from(pluginIds)
        .map((id) => {
            const packageInfo = packages?.find((pkg) => pkg.guid === id);
            const pluginInfo = findBestPluginInfo(id, plugins);

            let version;
            if (pluginInfo) {
                const repoVersion = packageInfo?.versions?.find((v) => v.version === pluginInfo.Version);
                version = repoVersion || {
                    version: pluginInfo.Version,
                    VersionNumber: pluginInfo.Version
                };
            } else {
                version = packageInfo?.versions?.[0];
            }

            let imageUrl;
            if (pluginInfo?.HasImage) {
                imageUrl = api?.getUri(`/Plugins/${pluginInfo.Id}/${pluginInfo.Version}/Image`);
            }

            let category = packageInfo?.category;
            if (!packageInfo) {
                switch (id) {
                    case 'a629c0dafac54c7e931a7174223f14c8':
                    case '8c95c4d2e50c4fb0a4f36c06ff0f9a1a':
                        category = PluginCategory.Music;
                        break;
                    case 'a628c0dafac54c7e9d1a7134223f14c8':
                    case 'b8715ed16c4745289ad3f72deb539cd4':
                        category = PluginCategory.MoviesAndShows;
                        break;
                    case '872a78491171458da6fb3de3d442ad30':
                        category = PluginCategory.General;
                }
            }

            return {
                canUninstall: !!pluginInfo?.CanUninstall,
                category,
                description: pluginInfo?.Description || packageInfo?.description || packageInfo?.overview,
                id,
                imageUrl: imageUrl || packageInfo?.imageUrl || undefined,
                isEnabled: pluginInfo?.Status !== PluginStatusEnum.Disabled,
                name: pluginInfo?.Name || packageInfo?.name,
                owner: packageInfo?.owner,
                status: pluginInfo?.Status,
                configurationPage: findBestConfigurationPage(configurationPages || [], id),
                version,
                versions: packageInfo?.versions || []
            };
        })
        .sort(({ name: nameA }, { name: nameB }) => (nameA || '').localeCompare(nameB || ''));
}
