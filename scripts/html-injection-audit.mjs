#!/usr/bin/env node
/**
 * Regenerates HTML injection audit statistics for docs/html-injection-audit.md.
 * Run: node scripts/html-injection-audit.mjs
 */
import { execSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

function rg(pattern, extraArgs = '') {
    return execSync(`rg ${extraArgs} ${JSON.stringify(pattern)} src`, {
        cwd: root,
        encoding: 'utf8'
    }).trim();
}

function fileHasSanitizerImport(file) {
    try {
        execSync(
            `rg -q 'DOMPurify|dompurify|escape-html|escapeHtml' ${JSON.stringify(file)}`,
            { cwd: root, stdio: 'pipe' }
        );
        return true;
    } catch {
        return false;
    }
}

const countLines = rg('\\.innerHTML\\s*=', '-c');
const byFile = countLines.split('\n').filter(Boolean).map((line) => {
    const lastColon = line.lastIndexOf(':');
    const file = line.slice(0, lastColon);
    const count = Number(line.slice(lastColon + 1));
    return {
        file,
        count,
        sanitized: fileHasSanitizerImport(file)
    };
});

const totalAssignments = byFile.reduce((sum, f) => sum + f.count, 0);
const innerHtmlFiles = byFile.length;
const sanitizedCount = byFile.filter((f) => f.sanitized).length;
const unsanitized = byFile.filter((f) => !f.sanitized).sort((a, b) => b.count - a.count);

const insertAdjacent = [...new Set(
    rg('insertAdjacentHTML').split('\n').filter(Boolean).map((line) => line.split(':')[0])
)];

const dangerous = rg('-l', 'dangerouslySetInnerHTML').split('\n').filter(Boolean);
const domPurifySanitize = rg('-l', 'DOMPurify\\.sanitize').split('\n').filter(Boolean);

const generated = `# HTML injection audit (generated)

Generated: ${new Date().toISOString()}

| Metric | Value |
|--------|------:|
| Files with \`.innerHTML =\` | ${innerHtmlFiles} |
| Total \`.innerHTML =\` assignments | ${totalAssignments} |
| Files with any sanitizer import in same file | ${sanitizedCount} |
| Files without sanitizer import (heuristic) | ${unsanitized.length} |
| Files with \`insertAdjacentHTML\` | ${insertAdjacent.length} |
| Files with \`dangerouslySetInnerHTML\` | ${dangerous.length} |
| Files calling \`DOMPurify.sanitize()\` | ${domPurifySanitize.length} |

## Unsanitized files (by assignment count)

| Count | File |
|------:|------|
${unsanitized.map((f) => `| ${f.count} | \`${f.file}\` |`).join('\n')}

## insertAdjacentHTML

${insertAdjacent.map((f) => `- \`${f}\``).join('\n')}

## dangerouslySetInnerHTML

${dangerous.map((f) => `- \`${f}\``).join('\n')}

## DOMPurify.sanitize call sites

${domPurifySanitize.map((f) => `- \`${f}\``).join('\n')}
`;

const outPath = path.join(root, 'docs', 'html-injection-audit-generated.md');
writeFileSync(outPath, generated);
console.log(`Wrote ${outPath}`);
