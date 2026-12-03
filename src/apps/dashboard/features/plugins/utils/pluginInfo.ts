import type { PluginInfo } from '@jellyfin/sdk/lib/generated-client/models/plugin-info';
import { PluginStatus } from '@jellyfin/sdk/lib/generated-client/models/plugin-status';

/**
 * HACK: The Plugins API is returning garbage data in some cases,
 * so we need to try to find the "best" match if multiple exist.
 */
export const findBestPluginInfo = (
    pluginId: string,
    plugins?: PluginInfo[]
) => {
    if (!plugins) return;
    const matches = plugins.filter((p) => p.Id === pluginId);
    const firstMatch = matches?.[0];

    if (matches.length > 1) {
        return matches.find((p) => p.Status === PluginStatus.Disabled)
            || matches.find((p) => p.Status === PluginStatus.Restart)
            || firstMatch;
    }

    return firstMatch;
};
