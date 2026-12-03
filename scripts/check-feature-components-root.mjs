#!/usr/bin/env node
import { readdirSync, statSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const MAX_ROOT = 8;

/** Features allowed more than MAX_ROOT root component files until cleaned up. */
const GRANDFATHER = {
    'src/apps/modern/features/libraries/components': 999
};

const APP_ROOTS = [
    path.join(ROOT, 'src/apps/dashboard/features'),
    path.join(ROOT, 'src/apps/modern/features')
];

function countRootTsx(dir) {
    try {
        return readdirSync(dir).filter((f) => {
            const full = path.join(dir, f);
            return statSync(full).isFile() && /\.tsx?$/.test(f);
        }).length;
    } catch {
        return 0;
    }
}

let failed = false;

for (const featuresRoot of APP_ROOTS) {
    let features;
    try {
        features = readdirSync(featuresRoot);
    } catch {
        continue;
    }
    for (const feature of features) {
        const componentsDir = path.join(featuresRoot, feature, 'components');
        const rel = path.relative(ROOT, componentsDir).replaceAll('\\', '/');
        const limit = GRANDFATHER[rel] ?? MAX_ROOT;
        const count = countRootTsx(componentsDir);
        if (count > limit) {
            console.error(`${rel}: ${count} root .ts/.tsx files (max ${limit})`);
            failed = true;
        }
    }
}

if (failed) {
    process.exit(1);
}

console.log('Feature component root caps OK');
