import type { ConfigurationPageInfo } from '@jellyfin/sdk/lib/generated-client/models/configuration-page-info';

export const findBestConfigurationPage = (
    configurationPages: ConfigurationPageInfo[],
    pluginId: string
) => {
    const candidates = configurationPages.filter((c) => c.PluginId === pluginId);

    if (candidates.length === 0) return;
    if (candidates.length === 1) return candidates[0];

    const menuCandidate = candidates.find((c) => !!c.EnableInMainMenu);
    if (menuCandidate) return menuCandidate;

    return candidates[0];
};
