import type { Api } from '@jellyfin/sdk';
import type {
    PluginApiDisablePluginRequest,
    PluginApiEnablePluginRequest,
    PluginApiGetConfigurationPagesRequest,
    PluginApiGetPackageInfoRequest,
    PluginApiInstallPackageRequest,
    PluginApiSetRepositoriesRequest,
    PluginApiUninstallPluginByVersionRequest
} from '@jellyfin/sdk/lib/generated-client/api/plugin-api';
import { getPluginApi } from '@jellyfin/sdk/lib/utils/api/plugin-api';
import type { AxiosRequestConfig } from 'axios';

export async function getPlugins(api: Api, options?: AxiosRequestConfig) {
    const response = await getPluginApi(api).getPlugins(options);
    return response.data;
}

export async function getPackages(api: Api, options?: AxiosRequestConfig) {
    const response = await getPluginApi(api).getPackages(options);
    return response.data;
}

export async function getConfigurationPages(
    api: Api,
    params?: PluginApiGetConfigurationPagesRequest,
    options?: AxiosRequestConfig
) {
    const response = await getPluginApi(api).getConfigurationPages(params, options);
    return response.data;
}

export async function getRepositories(api: Api, options?: AxiosRequestConfig) {
    const response = await getPluginApi(api).getRepositories(options);
    return response.data;
}

export async function getPackageInfo(
    api: Api,
    params: PluginApiGetPackageInfoRequest,
    options?: AxiosRequestConfig
) {
    const response = await getPluginApi(api).getPackageInfo(params, options);
    return response.data;
}

export function installPackage(api: Api, params: PluginApiInstallPackageRequest) {
    return getPluginApi(api).installPackage(params);
}

export function enablePlugin(api: Api, params: PluginApiEnablePluginRequest) {
    return getPluginApi(api).enablePlugin(params);
}

export function disablePlugin(api: Api, params: PluginApiDisablePluginRequest) {
    return getPluginApi(api).disablePlugin(params);
}

export function uninstallPlugin(api: Api, params: PluginApiUninstallPluginByVersionRequest) {
    return getPluginApi(api).uninstallPluginByVersion(params);
}

export function setRepositories(api: Api, params: PluginApiSetRepositoriesRequest) {
    return getPluginApi(api).setRepositories(params);
}
