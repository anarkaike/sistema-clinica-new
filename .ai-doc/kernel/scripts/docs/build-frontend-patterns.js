import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PROJECT_ROOT = path.join(__dirname, '../../../..');

const DATA_FILE = path.join(PROJECT_ROOT, '.ai-doc/data/memory/frontend-patterns.json');
const TARGET_DIR = path.join(
    PROJECT_ROOT,
    'docs/40--tech-manual/20--project-architecture-patterns/frontend-patterns'
);

function readJson(filePath) {
    if (!fs.existsSync(filePath)) {
        throw new Error(`Arquivo JSON não encontrado: ${filePath}`);
    }

    return JSON.parse(fs.readFileSync(filePath, 'utf8'));
}

function ensureDir(dirPath) {
    fs.mkdirSync(dirPath, { recursive: true });
}

function resolveTargetFile(item) {
    if (item.relative_path) {
        return path.join(TARGET_DIR, item.relative_path);
    }

    const fallbackRelative = `${item.slug ?? 'sem-slug'}.md`.replace(/__/g, path.sep);
    return path.join(TARGET_DIR, fallbackRelative);
}

function buildFallbackMarkdown(item) {
    return `---
title: ${item.title ?? item.slug}
subtitle: ${item.subtitle ?? ''}
description: ${item.description ?? ''}
author: ${item.author ?? 'Time Alpha Clinic'}
status: ${item.status ?? 'draft'}
category: ${item.category ?? 'frontend'}
---

# ${item.title ?? item.slug}

_${item.description ?? 'Documento gerado automaticamente a partir do SSoT frontend-patterns.'}_
`;
}

function main() {
    console.log('🧱 Gerando Frontend Patterns a partir do SSoT...');

    const data = readJson(DATA_FILE);
    const items = Array.isArray(data.items) ? data.items : [];

    if (!items.length) {
        console.warn('⚠️ Nenhum registro encontrado em frontend-patterns.json.');
        return;
    }

    items.forEach((item) => {
        if (!item.slug) {
            console.warn('⚠️ Item ignorado (slug ausente).');
            return;
        }

        const targetFile = resolveTargetFile(item);
        ensureDir(path.dirname(targetFile));
        const content = item.raw_markdown ?? buildFallbackMarkdown(item);
        const finalContent = content.endsWith('\n') ? content : `${content}\n`;
        fs.writeFileSync(targetFile, finalContent, 'utf8');
        console.log(`✅ Atualizado: ${path.relative(PROJECT_ROOT, targetFile)}`);
    });
}

try {
    main();
} catch (error) {
    console.error('❌ Falha ao gerar frontend patterns:', error.message);
    process.exit(1);
}
