import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PROJECT_ROOT = path.join(__dirname, '../../../..');

const DATA_FILE = path.join(PROJECT_ROOT, '.ai-doc/data/memory/tech-stack-items.json');
const TARGET_DIR = path.join(PROJECT_ROOT, 'docs/55--tech-stack');

function readJson(filePath) {
    if (!fs.existsSync(filePath)) {
        throw new Error(`Arquivo JSON não encontrado: ${filePath}`);
    }

    const content = fs.readFileSync(filePath, 'utf8');
    return JSON.parse(content);
}

function ensureDir(dirPath) {
    fs.mkdirSync(dirPath, { recursive: true });
}

function badgeUrl(label, value, color = 'blue') {
    const encode = (text) => encodeURIComponent(text.replace(/\s+/g, '_'));
    return `https://img.shields.io/badge/${encode(label)}-${encode(value)}-${color}?style=flat-square`;
}

function renderBadges(badges = []) {
    if (!badges.length) {
        return '';
    }

    return badges
        .map(
            ({ label, value, color }) =>
                `> ![${label}](${badgeUrl(label, value, color ?? 'blue')})`
        )
        .join('\n');
}

function renderList(items = [], formatter) {
    if (!items.length) {
        return '_Não registrado._';
    }

    if (typeof formatter === 'function') {
        return items.map(formatter).join('\n');
    }

    return items.map((text) => `* ${text}`).join('\n');
}

function renderLinks(links = [], type = 'official') {
    if (!links.length) {
        return '_Sem links registrados._';
    }

    const key = type === 'internal' ? 'path' : 'url';

    return links
        .map(({ label, [key]: href }) => `* [${label}](${href})`)
        .join('\n');
}

function buildMarkdown(item) {
    const {
        title,
        subtitle,
        description,
        author,
        status,
        version,
        category,
        slug,
        badges = [],
        context = {},
        implementation = {},
        links = {},
        history = [],
    } = item;

    const badgeBlock = renderBadges(badges);
    const alternativesBlock = renderList(context.alternatives ?? [], ({ name, rationale }) => `* **${name}**: ${rationale}`);
    const reasonsBlock = renderList(context.reasons ?? []);
    const patternsBlock = renderList(implementation.patterns ?? []);
    const historyBlock = history.length
        ? history
            .map(
                ({ date, version: histVersion, author: histAuthor, description: desc }) =>
                    `| ${date} | ${histVersion ?? '-'} | ${histAuthor ?? '-'} | ${desc ?? '-'} |`
            )
            .join('\n')
        : '| - | - | - | Nenhum histórico registrado. |';

    const internalLinksBlock = renderLinks(links.internal ?? [], 'internal');
    const officialLinksBlock = renderLinks(links.official ?? [], 'official');

    return `---
title: ${title}
subtitle: ${subtitle ?? ''}
description: ${description ?? ''}
author: ${author ?? 'Time Alpha Clinic'}
status: ${status ?? 'done'}
---

> 🍞 **Caminho**: [Home](../../README.md) > [Stack Tecnológica](./README.md) > [${title}]

# 🛠️ ${title}

**${item.summary ?? ''}**

> 🏷️ **Categoria**: ${category ?? 'N/D'} | 🚀 **Versão**: ${version ?? 'N/D'}
>
${badgeBlock}

> 📄 _Gerado automaticamente a partir de \`.ai-doc/data/memory/tech-stack-items.json\`._

---

## 🌍 Contexto de Mercado & Alternativas

${context.market ?? '_Sem contexto registrado._'}

### Alternativas Consideradas
${alternativesBlock}

### 🏆 Por que escolhemos ${title}?
${reasonsBlock}

---

## 🏗️ Implementação no Projeto

${implementation.summary ?? ''}

### 📂 Estrutura de Arquivos

\`\`\`text
${implementation.file_structure ?? 'Sem estrutura registrada.'}
\`\`\`

### 🧩 Padrões Adotados
${patternsBlock}

### ⚠️ Desafios & Soluções
> [!NOTE]
> **Desafio**: ${implementation.challenge?.description ?? 'Sem desafios registrados.'}
>
> **Solução**: ${implementation.challenge?.solution ?? 'Sem solução registrada.'}

---

## 📚 Recursos & Referências

### 🔗 Links Oficiais
${officialLinksBlock}

### 📘 Documentação Interna Relacionada
${internalLinksBlock}

---

## 📜 Histórico de Alterações

| Data | Versão | Autor | Descrição |
| :--- | :---: | :--- | :--- |
${historyBlock}

## 🔗 Veja Também

> 🔗 **Links Relacionados**:
> * **[Tech Stack](../55--tech-stack/README.md)** — visão geral.
> * **[Manual Técnico](../40--tech-manual/README.md)** — padrões e arquiteturas relacionadas.
`;
}

function main() {
    console.log('🧱 Gerando capítulos individuais da Tech Stack...');
    ensureDir(TARGET_DIR);

    const data = readJson(DATA_FILE);
    const items = Array.isArray(data.items) ? data.items : [];

    if (!items.length) {
        console.warn('⚠️ Nenhuma tecnologia registrada em tech-stack-items.json.');
        return;
    }

    items.forEach((item) => {
        if (!item.slug) {
            console.warn('⚠️ Item ignorado (slug ausente):', item.title ?? 'sem título');
            return;
        }

        const targetFile = path.join(TARGET_DIR, `${item.slug}.md`);
        const content = item.raw_markdown ? item.raw_markdown : buildMarkdown(item);
        const finalContent = content.endsWith('\n') ? content : `${content}\n`;
        fs.writeFileSync(targetFile, finalContent, 'utf8');
        console.log(`✅ Atualizado: ${path.relative(PROJECT_ROOT, targetFile)}`);
    });
}

try {
    main();
} catch (error) {
    console.error('❌ Falha ao gerar tech stack items:', error.message);
    process.exit(1);
}
