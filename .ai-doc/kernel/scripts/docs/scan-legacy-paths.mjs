#!/usr/bin/env node

/**
 * Scanner de paths legados (.ai-doc/tasks, .ai-doc/ai-manifest.json etc.)
 * Gera relatório em .ai-doc/data/analysis/findings/YYYYMMDD-path-audit.md
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '../../../../');

const OUTPUT_DIR = path.join(ROOT_DIR, '.ai-doc/data/analysis/findings');
const ISO_DATE = new Date();
const DATE_STAMP = ISO_DATE.toISOString().slice(0, 10).replace(/-/g, '');
const OUTPUT_FILE = path.join(OUTPUT_DIR, `${DATE_STAMP}-path-audit.md`);

const TARGET_PATTERNS = [
    {
        pattern: '.ai-doc/tasks',
        recommendation: '.ai-doc/data/tasks',
    },
    {
        pattern: '.ai-doc/ai-manifest.json',
        recommendation: '.ai-doc/ai-package.json',
    },
    {
        pattern: '.ai-doc/changelog/',
        recommendation: '.ai-doc/data/changelog/',
    },
    {
        pattern: '.ai-doc/reports/',
        recommendation: '.ai-doc/data/reports/',
    },
    {
        pattern: '.ai-doc/templates/',
        recommendation: '.ai-doc/ai-modules/___templates/assets/',
    },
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
    '.ai-doc/data/analysis/findings',
    '.ai-doc/data/tasks/done',
    '.ai-doc/data/reports/self-evolution',
    '.ai-doc/data/reports',
    '.ai-doc/kernel/scripts/docs',
    'scripts/lib/scanners',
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
    return [...IGNORE_DIRS].some(dir => {
        if (relativePath === dir) return true;
        return relativePath.startsWith(`${dir}/`);
    });
}

function isTextFile(filePath) {
    const ext = getFileExtension(filePath);
    return TEXT_EXTENSIONS.has(ext) || ext === '';
}

function getFileExtension(filePath) {
    if (filePath.endsWith('.blade.php')) return '.blade.php';
    return path.extname(filePath);
}

function collectFiles(startDir) {
    const stack = [startDir];
    const files = [];

    while (stack.length) {
        const currentDir = stack.pop();
        const relative = path.relative(ROOT_DIR, currentDir);

        if (relative && shouldSkipDir(relative)) {
            continue;
        }

        const entries = fs.readdirSync(currentDir, { withFileTypes: true });
        for (const entry of entries) {
            const fullPath = path.join(currentDir, entry.name);
            const relPath = path.relative(ROOT_DIR, fullPath);

            if (entry.isDirectory()) {
                stack.push(fullPath);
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

function buildReportContent(matches) {
    const summary = TARGET_PATTERNS.map(({ pattern, recommendation }) => {
        const count = matches.filter(match => match.pattern === pattern).length;
        return `- \`${pattern}\` → ${count} ocorrência(s). Recomenda-se atualizar para \`${recommendation}\`.`;
    }).join('\n');

    const tableRows = matches.length
        ? matches
            .map((match, index) =>
                `| ${index + 1} | ${match.file} | ${match.lineNumber} | \`${match.pattern}\` | ${match.snippet.replace(/\|/g, '\\|')} |`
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

Audit automática para identificar referências a paths legados do kernel.

## 🎯 Escopo do Scanner
${summary || '- Nenhum padrão monitorado.'}

## 📑 Resultados Detalhados
| # | Arquivo | Linha | Padrão | Trecho |
| - | ------- | ----- | ------ | ------ |
${tableRows}

## ✅ Recomendações
- Substituir paths legados pelos apontados em \`system-config.json\`.
- Após correções, executar \`npm run ai:build\` + \`npm run ai:health\` e atualizar este relatório.
`;
}

function writeReport(content) {
    fs.writeFileSync(OUTPUT_FILE, content);
    console.log(`📄 Relatório gerado em: ${path.relative(process.cwd(), OUTPUT_FILE)}`);
}

function main() {
    console.log('🔍 Iniciando scanner de paths legados...');
    ensureOutputDir();
    const files = collectFiles(ROOT_DIR);
    console.log(`📂 Arquivos analisados: ${files.length}`);

    const matches = files.flatMap(file => findMatches(file));
    console.log(`⚠️ Ocorrências encontradas: ${matches.length}`);

    const reportContent = buildReportContent(matches);
    writeReport(reportContent);
}

main();
