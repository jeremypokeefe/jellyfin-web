#!/usr/bin/env node
/**
 * Runs ESLint with layer boundary rules on data/repositories and data/services paths.
 */
import { execSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

const globs = [
    'src/**/data/repositories/**/*.ts',
    'src/**/data/services/**/*.ts',
    'src/platform/**/*.ts'
].join(' ');

try {
    execSync(`npx eslint ${globs}`, { cwd: ROOT, stdio: 'inherit' });
} catch {
    process.exit(1);
}

console.log('Layer paths ESLint OK');
