import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PROJECT_ROOT = path.join(__dirname, '../../../..');

const DOCS_DIR = path.join(
    PROJECT_ROOT,
    'docs/40--tech-manual/20--project-architecture-patterns/backend-patterns'
);
const DATA_FILE = path.join(PROJECT_ROOT, '.ai-doc/data/memory/backend-patterns.json');

function readJson(filePath) {
    if (!fs.existsSync(filePath)) {
        return { schema_version: '1.0.0', generated_at: null, items: [] };
    }

    return JSON.parse(fs.readFileSync(filePath, 'utf8'));
}

function writeJson(filePath, data) {
    fs.writeFileSync(filePath, `${JSON.stringify(data, null, 2)}\n`, 'utf8');
}

function listPatternFiles() {
    if (!fs.existsSync(DOCS_DIR)) {
        throw new Error(`Diretório de padrões não encontrado: ${DOCS_DIR}`);
    }

    return fs
        .readdirSync(DOCS_DIR)
        .filter((file) => file.endsWith('.md') && file.toLowerCase() !== 'readme.md');
}

function parseFrontmatter(content) {
    if (!content.startsWith('---')) {
        return {};
    }

    const endIndex = content.indexOf('\n---', 3);
    if (endIndex === -1) {
        return {};
    }

    const frontmatterBlock = content.slice(3, endIndex).trim();
    const lines = frontmatterBlock.split('\n');
    const data = {};

    for (const line of lines) {
        const [key, ...rest] = line.split(':');
        if (!key || rest.length === 0) continue;
        data[key.trim()] = rest.join(':').trim();
    }

    return data;
}

function main() {
    const existing = readJson(DATA_FILE);
    const map = new Map((existing.items ?? []).map((item) => [item.slug, item]));
    const files = listPatternFiles();

    let imported = 0;

    files.forEach((file) => {
        const slug = path.basename(file, '.md');
        const fullPath = path.join(DOCS_DIR, file);
        const content = fs.readFileSync(fullPath, 'utf8');
        const frontmatter = parseFrontmatter(content);
        const previous = map.get(slug) ?? {};

        const relativePath = path.relative(PROJECT_ROOT, fullPath);

        map.set(slug, {
            ...previous,
            slug,
            title: frontmatter.title ?? previous.title ?? slug,
            subtitle: frontmatter.subtitle ?? previous.subtitle ?? '',
            description: frontmatter.description ?? previous.description ?? '',
            author: frontmatter.author ?? previous.author ?? 'Sistema Clínica Team',
            status: frontmatter.status ?? previous.status ?? 'done',
            category: previous.category ?? 'backend',
            relative_path: relativePath,
            raw_markdown: content,
        });

        if (!previous.raw_markdown) {
            imported += 1;
        }
    });

    const items = Array.from(map.values()).sort((a, b) => a.slug.localeCompare(b.slug));
    const payload = {
        schema_version: existing.schema_version ?? '1.0.0',
        generated_at: new Date().toISOString(),
        items,
    };

    writeJson(DATA_FILE, payload);
    console.log(`✅ Backend patterns sincronizados. Arquivos atualizados: ${files.length}, novos registros: ${imported}`);
}

try {
    main();
} catch (error) {
    console.error('❌ Falha ao importar backend patterns:', error.message);
    process.exit(1);
}
