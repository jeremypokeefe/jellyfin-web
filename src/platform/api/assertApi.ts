import type { Api } from '@jellyfin/sdk';

/** Narrows optional SDK client for repository/service calls from hooks. */
export function assertApi(api: Api | undefined): Api {
    if (!api) {
        throw new Error('Jellyfin API client is not available');
    }
    return api;
}
