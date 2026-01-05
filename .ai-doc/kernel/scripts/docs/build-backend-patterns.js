import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PROJECT_ROOT = path.join(__dirname, '../../../..');

const DATA_FILE = path.join(PROJECT_ROOT, '.ai-doc/data/memory/backend-patterns.json');
const TARGET_DIR = path.join(
    PROJECT_ROOT,
    'docs/40--tech-manual/20--project-architecture-patterns/backend-patterns'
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

function buildFallbackMarkdown(item) {
    return `---
title: ${item.title ?? item.slug}
subtitle: ${item.subtitle ?? ''}
description: ${item.description ?? ''}
author: ${item.author ?? 'Sistema Clínica Team'}
status: ${item.status ?? 'draft'}
---

# ${item.title ?? item.slug}

_${item.description ?? 'Documento gerado automaticamente a partir do SSoT backend-patterns.'}_
`;
}

function main() {
    console.log('🧱 Gerando Backend Patterns a partir do SSoT...');
    ensureDir(TARGET_DIR);

    const data = readJson(DATA_FILE);
    const items = Array.isArray(data.items) ? data.items : [];

    if (!items.length) {
        console.warn('⚠️ Nenhum registro encontrado em backend-patterns.json.');
        return;
    }

    items.forEach((item) => {
        if (!item.slug) {
            console.warn('⚠️ Item ignorado (slug ausente).');
            return;
        }

        const targetFile = path.join(TARGET_DIR, `${item.slug}.md`);
        const content = item.raw_markdown ?? buildFallbackMarkdown(item);
        const finalContent = content.endsWith('\n') ? content : `${content}\n`;
        fs.writeFileSync(targetFile, finalContent, 'utf8');
        console.log(`✅ Atualizado: ${path.relative(PROJECT_ROOT, targetFile)}`);
    });
}

try {
    main();
} catch (error) {
    console.error('❌ Falha ao gerar backend patterns:', error.message);
    process.exit(1);
}
