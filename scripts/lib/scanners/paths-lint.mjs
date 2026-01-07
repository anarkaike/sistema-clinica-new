#!/usr/bin/env node

/**
 * Scanner de paths legados (.ai-doc/tasks, .ai-doc/ai-manifest.json, etc.).
 * Resultado: `.ai-doc/data/analysis/findings/analysis--path-audit-<timestamp>.md`.
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '../../..');

const OUTPUT_DIR = path.join(ROOT_DIR, '.ai-doc/data/analysis/findings');
const ISO_DATE = new Date();
const DATE_STAMP = ISO_DATE.toISOString().replace(/[:.]/g, '-');
const OUTPUT_FILE = path.join(OUTPUT_DIR, `analysis--path-audit-${DATE_STAMP}.md`);

const TARGET_PATTERNS = [
    { pattern: '.ai-doc/tasks', recommendation: '.ai-doc/data/tasks' },
    { pattern: '.ai-doc/ai-manifest.json', recommendation: '.ai-doc/ai-package.json' },
    { pattern: '.ai-doc/changelog/', recommendation: '.ai-doc/data/changelog/' },
    { pattern: '.ai-doc/reports/', recommendation: '.ai-doc/data/reports/' },
    { pattern: '.ai-doc/templates/', recommendation: '.ai-doc/ai-modules/___templates/assets/' },
];

const IGNORE_DIRS = new Set([
    '.git',
    'node_modules',
    'vendor',
    'storage',
    'public/storage',
    'bootstrap/cache',
    '.idea',
    '.vscode',
    '.ai-doc/data/orchestration',
    '.ai-doc/data/live-state',
    '.ai-doc/data/queue',
    '.ai-doc/data/self-audit',
    '.ai-doc/data/scrum',
    '.ai-doc/data/reports/dashboard-images',
]);

const TEXT_EXTENSIONS = new Set([
    '.md',
    '.markdown',
    '.txt',
    '.json',
    '.json5',
    '.js',
    '.cjs',
    '.mjs',
    '.ts',
    '.tsx',
    '.jsx',
    '.vue',
    '.php',
    '.blade.php',
    '.yml',
    '.yaml',
    '.ini',
    '.conf',
    '.config',
    '.env',
    '.sh',
    '.bash',
    '.zsh',
    '.css',
    '.scss',
    '.less',
    '.xml',
    '.html',
    '.htm',
    '.lock',
    '.mcprules',
    '.mdc',
]);

function shouldSkipDir(relativePath) {
    if (!relativePath) return false;
    return [...IGNORE_DIRS].some(dir => relativePath === dir || relativePath.startsWith(`${dir}/`));
}

function getFileExtension(filePath) {
    if (filePath.endsWith('.blade.php')) return '.blade.php';
    return path.extname(filePath);
}

function isTextFile(filePath) {
    const ext = getFileExtension(filePath);
    return TEXT_EXTENSIONS.has(ext) || ext === '';
}

function collectFiles(startDir) {
    const pending = [startDir];
    const files = [];

    while (pending.length) {
        const currentDir = pending.pop();
        const relativeDir = path.relative(ROOT_DIR, currentDir);

        if (shouldSkipDir(relativeDir)) {
            continue;
        }

        const entries = fs.readdirSync(currentDir, { withFileTypes: true });
        for (const entry of entries) {
            const fullPath = path.join(currentDir, entry.name);
            const relPath = path.relative(ROOT_DIR, fullPath);

            if (entry.isDirectory()) {
                pending.push(fullPath);
            } else if (entry.isFile() && isTextFile(relPath)) {
                files.push(fullPath);
            }
        }
    }

    return files;
}

function findMatches(filePath) {
    const content = fs.readFileSync(filePath, 'utf8');
    const lines = content.split(/\r?\n/u);
    const results = [];

    TARGET_PATTERNS.forEach(({ pattern, recommendation }) => {
        lines.forEach((line, index) => {
            if (line.includes(pattern)) {
                results.push({
                    file: path.relative(ROOT_DIR, filePath),
                    lineNumber: index + 1,
                    pattern,
                    recommendation,
                    snippet: line.trim().slice(0, 180),
                });
            }
        });
    });

    return results;
}

function ensureOutputDir() {
    fs.mkdirSync(OUTPUT_DIR, { recursive: true });
}

function buildReport(matches) {
    const summary = TARGET_PATTERNS.map(({ pattern, recommendation }) => {
        const count = matches.filter(match => match.pattern === pattern).length;
        return `- \`${pattern}\` → ${count} ocorrência(s). Recomenda-se atualizar para \`${recommendation}\`.`;
    }).join('\n');

    const rows = matches.length
        ? matches
            .map(
                (match, index) =>
                    `| ${index + 1} | ${match.file} | ${match.lineNumber} | \`${match.pattern}\` | ${match.snippet.replace(/\|/g, '\\|')} |`,
            )
            .join('\n')
        : '| - | - | - | - | Nenhuma ocorrência |';

    return `---
type: analysis-finding
title: Legacy Path Audit
created_at: ${ISO_DATE.toISOString()}
status: open
severity: medium
---

# 🧭 Legacy Path Audit — ${ISO_DATE.toISOString().slice(0, 10)}

Scanner automático para identificar referências a paths legados do kernel.

## 🎯 Escopo do Scanner
${summary || '- Nenhum padrão monitorado.'}

## 📑 Resultados Detalhados
| # | Arquivo | Linha | Padrão | Trecho |
| - | ------- | ----- | ------ | ------ |
${rows}

## ✅ Recomendações
- Substituir paths legados pelos apontados em \`system-config.json\`.
- Após as correções, executar \`npm run ai:build\` + \`npm run ai:health\` e atualizar este relatório.
`;
}

function main() {
    console.log('🔍 Iniciando scanner de paths legados...');
    const files = collectFiles(ROOT_DIR);
    console.log(`📄 Arquivos analisados: ${files.length}`);

    const matches = files.flatMap(findMatches);
    console.log(`⚠️  Ocorrências encontradas: ${matches.length}`);

    ensureOutputDir();
    const reportContent = buildReport(matches);
    fs.writeFileSync(OUTPUT_FILE, reportContent, 'utf8');

    console.log(`📝 Relatório gerado em: ${OUTPUT_FILE}`);
    if (matches.length === 0) {
        console.log('✅ Nenhum path legado encontrado!');
    } else {
        console.log('📌 Revise o relatório para corrigir os paths listados.');
    }
}

main();
