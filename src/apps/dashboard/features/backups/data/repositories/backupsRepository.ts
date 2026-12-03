import type { Api } from '@jellyfin/sdk';
import { getBackupApi } from '@jellyfin/sdk/lib/utils/api/backup-api';
import type { AxiosRequestConfig } from 'axios';

export async function listBackups(api: Api, options?: AxiosRequestConfig) {
    const response = await getBackupApi(api).listBackups(options);
    return response.data;
}
