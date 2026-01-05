import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, '../../../..');

const TARGET_DIRECTORIES = [
    path.join(projectRoot, 'docs'),
    path.join(projectRoot, '.ai-doc')
];

const ALLOWED_EXTENSIONS = ['.md', '.json', '.js', '.ts', '.mjs', '.cjs'];

function readSystemConfig() {
    const configPath = path.join(projectRoot, '.ai-doc', 'data', 'memory', 'system-config.json');
    if (!fs.existsSync(configPath)) {
        return {};
    }

    try {
        return JSON.parse(fs.readFileSync(configPath, 'utf8'));
    } catch (error) {
        console.warn('⚠️  Falha ao ler system-config.json:', error.message);
        return {};
    }
}

function buildPathMappings(systemConfig) {
    const paths = systemConfig?.paths || {};
    const fallback = {
        tasks: '.ai-doc/data/tasks',
        analysis: '.ai-doc/data/analysis',
        changelog: '.ai-doc/data/changelog',
        reports: '.ai-doc/data/reports',
        templates: '.ai-doc/ai-modules/___templates/assets'
    };

    const canonical = {
        tasks: paths.tasks || fallback.tasks,
        analysis: paths.analysis || fallback.analysis,
        changelog: paths.changelog || fallback.changelog,
        reports: paths.reports || fallback.reports,
        templates: paths.templates || fallback.templates
    };

    const baseMappings = [
        { deprecated: '.ai-doc/data/tasks', replacement: canonical.tasks },
        { deprecated: '.ai-doc/data/analysis', replacement: canonical.analysis },
        { deprecated: '.ai-doc/data/changelog', replacement: canonical.changelog },
        { deprecated: '.ai-doc/data/reports', replacement: canonical.reports },
        { deprecated: '.ai-doc/ai-modules/___templates/assets', replacement: canonical.templates }
    ];

    const prefixes = ['', '../', '../../'];
    const mappings = [];

    baseMappings.forEach(({ deprecated, replacement }) => {
        prefixes.forEach((prefix) => {
            mappings.push({
                deprecated: joinPath(prefix, deprecated),
                replacement: joinPath(prefix, replacement)
            });
            mappings.push({
                deprecated: joinPath(prefix, `${deprecated}/`),
                replacement: joinPath(prefix, `${replacement}/`)
            });
        });
    });

    return dedupeMappings(mappings);
}

function joinPath(prefix, target) {
    if (!prefix) return target;
    if (target.startsWith('../') || target.startsWith('./')) {
        return `${prefix}${target}`;
    }
    return `${prefix}${target}`;
}

function dedupeMappings(entries) {
    const seen = new Set();
    return entries.filter(({ deprecated, replacement }) => {
        const key = `${deprecated}-->${replacement}`;
        if (seen.has(key)) return false;
        seen.add(key);
        return true;
    });
}

function collectFiles(dir) {
    const stack = [dir];
    const files = [];

    while (stack.length) {
        const current = stack.pop();
        if (!fs.existsSync(current)) continue;

        const stat = fs.statSync(current);
        if (stat.isDirectory()) {
            const entries = fs.readdirSync(current);
            entries.forEach((entry) => stack.push(path.join(current, entry)));
        } else if (stat.isFile()) {
            if (ALLOWED_EXTENSIONS.includes(path.extname(current))) {
                files.push(current);
            }
        }
    }

    return files;
}

function applyReplacements(filePath, mappings) {
    let content = fs.readFileSync(filePath, 'utf8');
    let changed = false;

    mappings.forEach(({ deprecated, replacement }) => {
        if (!deprecated || deprecated === replacement) return;

        const pattern = escapeRegExp(deprecated);
        const regex = new RegExp(pattern, 'g');
        if (regex.test(content)) {
            content = content.replace(regex, replacement);
            changed = true;
        }
    });

    if (changed) {
        fs.writeFileSync(filePath, content, 'utf8');
        console.log(`🔁 Atualizado: ${path.relative(projectRoot, filePath)}`);
        return 1;
    }

    return 0;
}

function escapeRegExp(value) {
    return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function main() {
    console.log('🔧 Iniciando migração de paths de documentação...');
    const config = readSystemConfig();
    const mappings = buildPathMappings(config);
    let updatedFiles = 0;

    TARGET_DIRECTORIES.forEach((dir) => {
        const files = collectFiles(dir);
        files.forEach((file) => {
            updatedFiles += applyReplacements(file, mappings);
        });
    });

    console.log(`✅ Migração concluída. Arquivos atualizados: ${updatedFiles}`);
}

main();
