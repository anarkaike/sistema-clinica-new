import { existsSync, readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';

const IDS_DIR = path.join(process.cwd(), '.ai-doc/ids');
const REQUIRED_FRONTMATTER = ['title', 'description', 'author', 'updated', 'status'];
const SECTION_RULES = [
    { key: 'de onde vim', label: '🔙 De onde vim', minChars: 120, minSentences: 2 },
    { key: 'onde estou', label: '📌 Onde estou', minChars: 120, minSentences: 2 },
    { key: 'para onde vou', label: '🔜 Para onde vou', minChars: 120, minSentences: 2 },
    {
        key: '📌 task atual',
        label: '📌 Task Atual',
        minChars: 60,
        minSentences: 1,
        requiresKeyword: 'Task Ativa'
    }
];

const COLORS = {
    red: str => `\u001b[31m${str}\u001b[0m`,
    green: str => `\u001b[32m${str}\u001b[0m`,
    yellow: str => `\u001b[33m${str}\u001b[0m`,
    cyan: str => `\u001b[36m${str}\u001b[0m`
};

function parseFrontmatter(content) {
    const match = content.match(/^---\s*\n([\s\S]*?)\n---/);
    if (!match) {
        return { data: {}, body: content.trim() };
    }

    const raw = match[1];
    const body = content.slice(match[0].length).trim();
    const data = {};

    raw.split(/\r?\n/).forEach(line => {
        const [key, ...rest] = line.split(':');
        if (!key || rest.length === 0) return;
        const value = rest.join(':').trim().replace(/^['"]|['"]$/g, '');
        data[key.trim()] = value;
    });

    return { data, body };
}

function extractSection(body, keyword) {
    const lines = body.split(/\r?\n/);
    const regex = new RegExp(`^###\\s+.*${keyword}.*$`, 'i');
    let startIndex = -1;

    for (let i = 0; i < lines.length; i++) {
        if (regex.test(lines[i].trim())) {
            startIndex = i + 1;
            break;
        }
    }

    if (startIndex === -1) return '';

    const collected = [];
    for (let j = startIndex; j < lines.length; j++) {
        const current = lines[j];
        if (/^###\s+/.test(current) || /^##\s+/.test(current)) {
            break;
        }
        if (current.trim() !== '') {
            collected.push(current.trim());
        }
    }

    return collected.join(' ');
}

function countSentences(text) {
    return (text.match(/[.!?]+/g) || []).length;
}

function validateIdentity(fileName) {
    const filePath = path.join(IDS_DIR, fileName);
    const raw = readFileSync(filePath, 'utf-8');
    const { data, body } = parseFrontmatter(raw);
    const errors = [];

    const missingFrontmatter = REQUIRED_FRONTMATTER.filter(key => !data[key] || !data[key].trim());
    if (missingFrontmatter.length > 0) {
        errors.push(`Frontmatter faltando: ${missingFrontmatter.join(', ')}`);
    }

    SECTION_RULES.forEach(rule => {
        const snippet = extractSection(body, rule.key);
        if (!snippet) {
            errors.push(`Seção “${rule.label}” não encontrada.`);
            return;
        }

        if (snippet.length < rule.minChars) {
            errors.push(
                `Seção “${rule.label}” muito curta (${snippet.length}/${rule.minChars} caracteres).`
            );
        }

        if (countSentences(snippet) < rule.minSentences) {
            errors.push(
                `Seção “${rule.label}” precisa de ao menos ${rule.minSentences} frases completas.`
            );
        }

        if (rule.requiresKeyword && !snippet.includes(rule.requiresKeyword)) {
            errors.push(
                `Seção “${rule.label}” deve conter o texto “${rule.requiresKeyword}” para referência rápida.`
            );
        }
    });

    return errors;
}

function main() {
    if (!existsSync(IDS_DIR)) {
        console.log(COLORS.red('⚠️  Diretório .ai-doc/ids não encontrado.'));
        process.exitCode = 1;
        return;
    }

    const files = readdirSync(IDS_DIR).filter(name => name.endsWith('.md'));
    if (files.length === 0) {
        console.log(COLORS.red('⚠️  Nenhuma identidade registrada.'));
        process.exitCode = 1;
        return;
    }

    const report = [];
    files.forEach(file => {
        const errors = validateIdentity(file);
        if (errors.length > 0) {
            report.push({ file, errors });
        }
    });

    if (report.length === 0) {
        console.log(COLORS.green('✅ Todas as identidades possuem contexto mínimo e seções obrigatórias.'));
        process.exitCode = 0;
        return;
    }

    console.log(COLORS.yellow('⚠️  Algumas identidades precisam de atenção:\n'));
    report.forEach(entry => {
        console.log(COLORS.cyan(`• ${entry.file.replace('.md', '')}`));
        entry.errors.forEach(err => console.log(`  - ${err}`));
        console.log('');
    });
    console.log(
        COLORS.red(
            '❌ Ajuste as identidades acima para manter o painel “Conselho de Personas” com, no mínimo, 5 linhas relevantes por IA.'
        )
    );
    process.exitCode = 1;
}

main();
