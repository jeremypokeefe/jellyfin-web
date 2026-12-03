import type { Api } from '@jellyfin/sdk';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { getPlugins } from './pluginsRepository';

const getPluginsMock = vi.fn();

vi.mock('@jellyfin/sdk/lib/utils/api/plugin-api', () => ({
    getPluginApi: () => ({
        getPlugins: getPluginsMock
    })
}));

describe('pluginsRepository', () => {
    beforeEach(() => {
        getPluginsMock.mockReset();
    });

    it('getPlugins returns plugin list from SDK', async () => {
        const plugins = [{ Name: 'Test', Id: 'abc' }];
        getPluginsMock.mockResolvedValue({ data: plugins });

        const result = await getPlugins({} as Api, { signal: undefined });

        expect(result).toEqual(plugins);
        expect(getPluginsMock).toHaveBeenCalledWith({ signal: undefined });
    });
});
