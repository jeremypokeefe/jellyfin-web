#!/usr/bin/env node
import { readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const specsDir = path.join(ROOT, 'docs/specs');
const indexPath = path.join(specsDir, 'README.md');

const specDirs = readdirSync(specsDir, { withFileTypes: true })
    .filter((d) => d.isDirectory() && /^\d{3}-/.test(d.name))
    .map((d) => d.name);

const index = readFileSync(indexPath, 'utf8');

for (const dir of specDirs) {
    const specPath = path.join(specsDir, dir, 'spec.md');
    try {
        readFileSync(specPath);
    } catch {
        console.error(`Missing spec.md for ${dir}`);
        process.exit(1);
    }
    if (!index.includes(dir)) {
        console.warn(`Warning: ${dir} not listed in docs/specs/README.md index`);
    }
}

console.log(`docs/specs OK (${specDirs.length} numbered specs)`);
