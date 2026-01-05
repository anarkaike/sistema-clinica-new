import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PROJECT_ROOT = path.join(__dirname, '../../../..');

const DOCS_DIR = path.join(PROJECT_ROOT, 'docs/55--tech-stack');
const DATA_FILE = path.join(PROJECT_ROOT, '.ai-doc/data/memory/tech-stack-items.json');

function readJson(filePath) {
    if (!fs.existsSync(filePath)) {
        return { schema_version: '1.0.0', generated_at: null, items: [] };
    }

    return JSON.parse(fs.readFileSync(filePath, 'utf8'));
}

function writeJson(filePath, data) {
    fs.writeFileSync(filePath, `${JSON.stringify(data, null, 2)}\n`, 'utf8');
}

function listTechFiles() {
    if (!fs.existsSync(DOCS_DIR)) {
        throw new Error(`Pasta docs/55--tech-stack não encontrada: ${DOCS_DIR}`);
    }

    return fs
        .readdirSync(DOCS_DIR)
        .filter((file) => file.endsWith('.md') && file !== 'README.md');
}

function parseFrontmatter(content) {
    if (!content.startsWith('---')) {
        return {};
    }

    const endIndex = content.indexOf('\n---', 3);
    if (endIndex === -1) {
        return {};
    }

    const fmRaw = content.slice(3, endIndex).trim();
    const lines = fmRaw.split('\n');
    const data = {};

    for (const line of lines) {
        const [key, ...rest] = line.split(':');
        if (!key || rest.length === 0) {
            continue;
        }
        data[key.trim()] = rest.join(':').trim();
    }

    return data;
}

function main() {
    const existing = readJson(DATA_FILE);
    const map = Object.fromEntries((existing.items ?? []).map((item) => [item.slug, item]));
    const files = listTechFiles();

    let importedCount = 0;

    files.forEach((file) => {
        const slug = path.basename(file, '.md');
        if (map[slug]) {
            return;
        }

        const fullPath = path.join(DOCS_DIR, file);
        const content = fs.readFileSync(fullPath, 'utf8');
        const frontmatter = parseFrontmatter(content);

        map[slug] = {
            slug,
            title: frontmatter.title ?? slug,
            subtitle: frontmatter.subtitle ?? '',
            description: frontmatter.description ?? '',
            author: frontmatter.author ?? 'Time Alpha Clinic',
            status: frontmatter.status ?? 'done',
            raw_markdown: content,
        };

        importedCount += 1;
    });

    const items = Object.values(map).sort((a, b) => a.slug.localeCompare(b.slug));
    const payload = {
        schema_version: existing.schema_version ?? '1.0.0',
        generated_at: new Date().toISOString(),
        items,
    };

    writeJson(DATA_FILE, payload);
    console.log(`✅ Import concluído. Novos itens adicionados: ${importedCount}`);
}

try {
    main();
} catch (error) {
    console.error('❌ Falha ao importar tech stack items:', error.message);
    process.exit(1);
}
