import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PROJECT_ROOT = path.resolve(__dirname, '../../../..');

const SYSTEM_CONFIG_PATH = path.join(PROJECT_ROOT, '.ai-doc/data/memory/system-config.json');
const TECH_MANUAL_DIR = path.join(PROJECT_ROOT, 'docs/40--tech-manual');
const README_PATH = path.join(TECH_MANUAL_DIR, 'README.md');
const MAX_DEPTH = 3;

const IGNORED_NAMES = new Set(['.DS_Store', '.gitkeep']);

function readJson(filePath) {
    if (!fs.existsSync(filePath)) {
        throw new Error(`Arquivo não encontrado: ${filePath}`);
    }

    return JSON.parse(fs.readFileSync(filePath, 'utf8'));
}

function toPosix(relativePath) {
    return relativePath.replace(/\\/g, '/');
}

function listEntries(relativePath = '.') {
    const absolutePath = path.join(TECH_MANUAL_DIR, relativePath);
    const entries = fs.readdirSync(absolutePath, { withFileTypes: true });

    return entries
        .filter((entry) => !entry.name.startsWith('.') && !IGNORED_NAMES.has(entry.name))
        .sort((a, b) => {
            if (a.isDirectory() && !b.isDirectory()) return -1;
            if (!a.isDirectory() && b.isDirectory()) return 1;
            return a.name.localeCompare(b.name);
        });
}

function buildTree(relativePath = '.', depth = 0) {
    if (depth > MAX_DEPTH) {
        return '';
    }

    const entries = listEntries(relativePath);
    const lines = [];
    const indent = '  '.repeat(depth);

    for (const entry of entries) {
        const entryPath = relativePath === '.'
            ? entry.name
            : path.join(relativePath, entry.name);

        const displayPath = toPosix(entryPath);

        if (entry.isDirectory()) {
            lines.push(`${indent}- **[\`${entry.name}/\`](${displayPath}/)**`);
            const child = buildTree(entryPath, depth + 1);
            if (child.trim().length > 0) {
                lines.push(child);
            }
        } else {
            lines.push(`${indent}- [\`${entry.name}\`](${displayPath})`);
        }
    }

    return lines.map((line) => (depth === 0 ? line : `${line}`)).join('\n');
}

function injectMarkers(content, generatedBlock, markers) {
    const { start, end } = markers;
    const block = `${start}\n${generatedBlock.trim()}\n${end}`;

    if (content.includes(start) && content.includes(end)) {
        const regex = new RegExp(`${escapeRegExp(start)}[\\s\\S]*?${escapeRegExp(end)}`, 'm');
        return content.replace(regex, block);
    }

    return `${content.trim()}\n\n${block}\n`;
}

function escapeRegExp(str) {
    return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function main() {
    console.log('🗺️ Gerando índice automático do manual técnico...');

    if (!fs.existsSync(TECH_MANUAL_DIR)) {
        throw new Error('Diretório docs/40--tech-manual não encontrado.');
    }

    const systemConfig = readJson(SYSTEM_CONFIG_PATH);
    const markers = systemConfig.markers ?? {
        start: '<!-- AUTO-GENERATED START -->',
        end: '<!-- AUTO-GENERATED END -->',
    };

    const tree = buildTree('.');
    const generated = [
        '## 🗺️ Mapa da Documentação (Auto)',
        '',
        '> _Seção sincronizada automaticamente. Edite a estrutura em `docs/40--tech-manual`._',
        '',
        `Gerado em: ${new Date().toISOString()}`,
        '',
        '- **[`40--tech-manual/`](./)**',
        tree ? tree.replace(/^/gm, '  ') : '  - _(vazio)_',
    ].join('\n');

    const readmeContent = fs.readFileSync(README_PATH, 'utf8');
    const updatedContent = injectMarkers(readmeContent, generated, markers);

    fs.writeFileSync(README_PATH, `${updatedContent.trim()}\n`, 'utf8');

    console.log(`✅ Índice atualizado em: ${README_PATH}`);
}

try {
    main();
} catch (error) {
    console.error('❌ Falha ao gerar índice do manual técnico:', error.message);
    process.exit(1);
}
