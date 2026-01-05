import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PROJECT_ROOT = path.join(__dirname, '../../../..');

const SOURCE_FILE = path.join(PROJECT_ROOT, '.ai-doc/data/memory/tech-stack.md');
const TARGET_FILE = path.join(PROJECT_ROOT, 'docs/55--tech-stack/README.md');

function readMarkdown(filePath) {
    if (!fs.existsSync(filePath)) {
        throw new Error(`Arquivo origem não encontrado: ${filePath}`);
    }

    return fs.readFileSync(filePath, 'utf8');
}

function normalizeSectionContent(lines = []) {
    const trimmed = lines.join('\n').trim();
    return trimmed.length ? trimmed : '_Sem conteúdo registrado no SSoT._';
}

function formatListSection(lines = []) {
    const filtered = lines.map((line) => line.trim()).filter(Boolean);
    if (!filtered.length) {
        return '_Sem itens registrados._';
    }

    const normalized = filtered.map((line) => {
        if (line.startsWith('- ')) {
            return `- ${line.slice(2)}`;
        }
        if (line.match(/^[*-]\s+/)) {
            return line.replace(/^[*-]\s+/, '- ');
        }
        return `- ${line}`;
    });

    return normalized.join('\n');
}

function parseSections(markdown) {
    const sections = {};
    const lines = markdown.split('\n');
    let current = null;

    for (const line of lines) {
        const headingMatch = line.match(/^##\s+(.*)$/);
        if (headingMatch) {
            current = headingMatch[1].trim();
            sections[current] = [];
            continue;
        }

        if (current) {
            sections[current].push(line);
        }
    }

    return sections;
}

function buildReadmeContent(sections, generatedAt) {
    const stackSection = formatListSection(sections['🛠️ Stack Principal']);
    const backendPatterns = normalizeSectionContent(sections['📐 Padrões de Arquitetura (Backend)']);
    const frontendPatterns = normalizeSectionContent(sections['🎨 Padrões de Arquitetura (Frontend)']);
    const criticalRules = normalizeSectionContent(sections['⚠️ Regras Críticas']);

    const frontmatter = `---
title: Stack Tecnológica
description: Visão geral da stack sincronizada automaticamente a partir do SSoT.
generated_from: .ai-doc/data/memory/tech-stack.md
generated_at: ${generatedAt}
---
`;

    return `${frontmatter}
> 🍞 **Caminho**: [Home](../README.md) > Stack Tecnológica
> 📄 Fonte: \`.ai-doc/data/memory/tech-stack.md\`

# 🧠 Stack Tecnológica (SSoT)

Este arquivo é gerado automaticamente a partir da memória técnica. Não edite manualmente — atualize o SSoT em \`.ai-doc/data/memory/tech-stack.md\`.

---

## 🛠️ Stack Principal
${stackSection}

---

## 📐 Padrões de Arquitetura (Backend)
${backendPatterns}

---

## 🎨 Padrões de Arquitetura (Frontend)
${frontendPatterns}

---

## ⚠️ Regras Críticas
${criticalRules}
`;
}

function writeReadme(content) {
    fs.mkdirSync(path.dirname(TARGET_FILE), { recursive: true });
    fs.writeFileSync(TARGET_FILE, content.endsWith('\n') ? content : `${content}\n`, 'utf8');
    console.log(`✅ README da Tech Stack atualizado em ${path.relative(PROJECT_ROOT, TARGET_FILE)}`);
}

function main() {
    console.log('🧩 Atualizando README da Tech Stack a partir do SSoT...');
    const markdown = readMarkdown(SOURCE_FILE);
    const sections = parseSections(markdown);

    const requiredSections = [
        '🛠️ Stack Principal',
        '📐 Padrões de Arquitetura (Backend)',
        '🎨 Padrões de Arquitetura (Frontend)',
        '⚠️ Regras Críticas',
    ];

    const missing = requiredSections.filter((name) => !sections[name]);
    if (missing.length) {
        throw new Error(`Seções obrigatórias não encontradas no SSoT: ${missing.join(', ')}`);
    }

    const content = buildReadmeContent(sections, new Date().toISOString());
    writeReadme(content);
}

try {
    main();
} catch (error) {
    console.error('❌ Falha ao gerar README da Tech Stack:', error.message);
    process.exit(1);
}
