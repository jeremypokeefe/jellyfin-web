import type { Api } from '@jellyfin/sdk';
import type { AxiosRequestConfig } from 'axios';

import * as backupsRepository from '../repositories/backupsRepository';

export async function listBackupsSorted(api: Api, options?: AxiosRequestConfig) {
    const backups = await backupsRepository.listBackups(api, options);

    return [...backups].sort((a, b) => {
        if (a.DateCreated && b.DateCreated) {
            return new Date(b.DateCreated).getTime() - new Date(a.DateCreated).getTime();
        }
        return 0;
    });
}
