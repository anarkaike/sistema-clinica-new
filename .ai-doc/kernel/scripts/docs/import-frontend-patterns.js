import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PROJECT_ROOT = path.join(__dirname, '../../../..');

const FRONTEND_DIR = path.join(
    PROJECT_ROOT,
    'docs/40--tech-manual/20--project-architecture-patterns/frontend-patterns'
);
const DATA_FILE = path.join(PROJECT_ROOT, '.ai-doc/data/memory/frontend-patterns.json');

function readJson(filePath) {
    if (!fs.existsSync(filePath)) {
        return { schema_version: '1.0.0', generated_at: null, items: [] };
    }

    return JSON.parse(fs.readFileSync(filePath, 'utf8'));
}

function writeJson(filePath, data) {
    fs.writeFileSync(filePath, `${JSON.stringify(data, null, 2)}\n`, 'utf8');
}

function listMarkdownFiles(dir, base = '') {
    if (!fs.existsSync(dir)) {
        throw new Error(`Diretório de padrões frontend não encontrado: ${dir}`);
    }

    const entries = fs.readdirSync(dir, { withFileTypes: true });
    const files = [];

    for (const entry of entries) {
        const relativePath = path.join(base, entry.name);
        const absolutePath = path.join(dir, entry.name);

        if (entry.isDirectory()) {
            files.push(...listMarkdownFiles(absolutePath, relativePath));
            continue;
        }

        if (!entry.isFile() || !entry.name.endsWith('.md')) {
            continue;
        }

        if (entry.name.toLowerCase() === 'readme.md') {
            continue;
        }

        files.push(relativePath);
    }

    return files;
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

function buildSlug(relativePath) {
    return relativePath.replace(/\.md$/i, '').replace(/[\\/]/g, '__');
}

function main() {
    const existing = readJson(DATA_FILE);
    const map = new Map((existing.items ?? []).map((item) => [item.slug, item]));
    const files = listMarkdownFiles(FRONTEND_DIR);

    let imported = 0;

    files.forEach((relativePath) => {
        const absolutePath = path.join(FRONTEND_DIR, relativePath);
        const content = fs.readFileSync(absolutePath, 'utf8');
        const frontmatter = parseFrontmatter(content);
        const slug = buildSlug(relativePath);
        const previous = map.get(slug) ?? {};

        map.set(slug, {
            ...previous,
            slug,
            title: frontmatter.title ?? previous.title ?? path.basename(relativePath, '.md'),
            subtitle: frontmatter.subtitle ?? previous.subtitle ?? '',
            description: frontmatter.description ?? previous.description ?? '',
            author: frontmatter.author ?? previous.author ?? 'Time Alpha Clinic',
            status: frontmatter.status ?? previous.status ?? 'done',
            category: previous.category ?? 'frontend',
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
    console.log(
        `✅ Frontend patterns sincronizados. Arquivos percorridos: ${files.length}, novos registros: ${imported}`
    );
}

try {
    main();
} catch (error) {
    console.error('❌ Falha ao importar frontend patterns:', error.message);
    process.exit(1);
}
