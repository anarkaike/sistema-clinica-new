import fs from 'fs';
import path from 'path';
import { spawnSync } from 'child_process';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// --- Configuration ---
const CONFIG_PATH = path.join(__dirname, '../config.json');
const AUTOMATION_SCRIPTS = [
    {
        label: 'Sincronizar SSoT da tech stack',
        file: 'import-tech-stack-items.js',
    },
    {
        label: 'Gerar capítulos da tech stack',
        file: 'build-tech-stack-items.js',
    },
    {
        label: 'Sincronizar padrões backend',
        file: 'import-backend-patterns.js',
    },
    {
        label: 'Gerar capítulos de backend patterns',
        file: 'build-backend-patterns.js',
    },
    {
        label: 'Sincronizar padrões frontend',
        file: 'import-frontend-patterns.js',
    },
    {
        label: 'Gerar capítulos de frontend patterns',
        file: 'build-frontend-patterns.js',
    },
];

function loadConfig() {
    try {
        const data = fs.readFileSync(CONFIG_PATH, 'utf8');
        return JSON.parse(data);
    } catch (err) {
        console.error('❌ Error reading config.json:', err.message);
        process.exit(1);
    }
}

function runAutomationScripts() {
    for (const { label, file } of AUTOMATION_SCRIPTS) {
        const scriptPath = path.join(__dirname, file);
        if (!fs.existsSync(scriptPath)) {
            console.warn(`⚠️ Script não encontrado (${label}): ${scriptPath}`);
            continue;
        }

        console.log(`⚙️ ${label}`);
        const result = spawnSync('node', [scriptPath], { stdio: 'inherit' });
        if (result.status !== 0) {
            console.error(`❌ Falha ao executar ${label}.`);
            process.exit(result.status ?? 1);
        }
    }
}

const config = loadConfig();

if (!config.paths?.structure_model || !config.paths?.doc || !config.paths?.templates) {
    console.error('❌ Configuração inválida. Verifique .ai-doc/kernel/scripts/config.json');
    process.exit(1);
}

const PROJECT_ROOT = path.join(__dirname, '../../../..');
const MODEL_DIR = path.join(PROJECT_ROOT, config.paths.structure_model);
const TEMPLATE_DIR = path.join(PROJECT_ROOT, config.paths.templates);
const CURRENT_TIMESTAMP = new Date().toISOString();

function resolveTargetRoot() {
    const args = process.argv.slice(2);
    const modeArg = args.find((arg) => arg.startsWith('--mode='));
    const mode = modeArg ? modeArg.split('=')[1] : 'test';

    if (!['test', 'prod'].includes(mode)) {
        console.error('❌ Invalid mode. Use --mode=test (default) or --mode=prod');
        process.exit(1);
    }

    if (mode === 'prod') {
        console.warn('⚠️ Running documentation generation in PRODUCTION mode. Current /docs will be updated.');
    } else if (!config.paths.doc_test) {
        console.error(
            '❌ O modo teste foi solicitado, mas "doc_test" não está configurado em .ai-doc/kernel/scripts/config.json.\n' +
            '   Adicione, por exemplo: "doc_test": "docs-new" e execute novamente.'
        );
        process.exit(1);
    }

    const targetRelativePath = mode === 'prod' ? config.paths.doc : config.paths.doc_test;

    return {
        absolutePath: path.join(PROJECT_ROOT, targetRelativePath),
        mode,
    };
}

const { absolutePath: TARGET_ROOT, mode: EXECUTION_MODE } = resolveTargetRoot();

// --- Helper Functions ---

function copyDirectoryStructure(source, target) {
    if (!fs.existsSync(target)) {
        fs.mkdirSync(target, { recursive: true });
        console.log(`📁 Created: ${target}`);
    }

    const items = fs.readdirSync(source, { withFileTypes: true });

    for (const item of items) {
        const sourcePath = path.join(source, item.name);
        const targetPath = path.join(target, item.name);

        if (item.isDirectory()) {
            copyDirectoryStructure(sourcePath, targetPath);
        } else if (item.isFile()) {
            // Check if it's a template placeholder or a real file
            // For now, we just copy the file content
            if (!fs.existsSync(targetPath)) {
                fs.copyFileSync(sourcePath, targetPath);
                console.log(`📄 Copied: ${item.name}`);
            }
        }
    }
}

function copyTemplates() {
    // Copy loose templates to .ai-doc/ai-modules/___templates/assets folder if it exists in target
    const targetTemplatesDir = path.join(TARGET_ROOT, '.ai-doc/ai-modules/___templates/assets');

    if (fs.existsSync(TEMPLATE_DIR) && fs.existsSync(targetTemplatesDir)) {
        console.log('ℹ️ Syncing standard templates...');
        const templates = fs.readdirSync(TEMPLATE_DIR);
        for (const tmpl of templates) {
            fs.copyFileSync(path.join(TEMPLATE_DIR, tmpl), path.join(targetTemplatesDir, tmpl));
            console.log(`   - ${tmpl}`);
        }
    }
}

function walkDirectory(dirPath, cb) {
    const entries = fs.readdirSync(dirPath, { withFileTypes: true });
    for (const entry of entries) {
        const fullPath = path.join(dirPath, entry.name);
        if (entry.isDirectory()) {
            walkDirectory(fullPath, cb);
        } else if (entry.isFile()) {
            cb(fullPath);
        }
    }
}

function deriveTitleFromFilename(filePath) {
    const base = path.basename(filePath, path.extname(filePath));
    return base.replace(/[-_]/g, ' ').replace(/\s+/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
}

function ensureFrontmatter(content, filePath) {
    if (!filePath.endsWith('.md')) {
        return content;
    }

    let body = content;
    let data = {};

    if (content.startsWith('---')) {
        const endIndex = content.indexOf('\n---', 3);
        if (endIndex !== -1) {
            const frontmatterRaw = content.substring(4, endIndex).trim();
            body = content.substring(endIndex + 4).replace(/^\s*/, '');
            frontmatterRaw.split('\n').forEach((line) => {
                const [key, ...rest] = line.split(':');
                if (!key) return;
                data[key.trim()] = rest.join(':').trim();
            });
        }
    }

    if (!data.title) {
        data.title = deriveTitleFromFilename(filePath);
    }

    if (!data.status) {
        data.status = 'draft';
    }

    data.last_updated = CURRENT_TIMESTAMP;

    const frontmatterString =
        Object.entries(data)
            .map(([key, value]) => `${key}: ${value}`)
            .join('\n') + '\n';

    return `---\n${frontmatterString}---\n\n${body.trim()}\n`;
}

function markPlaceholderContent(content) {
    const trimmed = content.replace(/---[\s\S]*?---/, '').trim();
    if (trimmed.length === 0) {
        return `${content.trim()}\n\n> [!NOTE]\n> TODO: Preencher conteúdo deste documento.\n`;
    }
    return content;
}

function postProcessGeneratedDocs(targetRoot) {
    console.log('🧹 Post-processing generated docs...');
    const stats = {
        placeholdersCreated: 0,
        frontmatterUpdated: 0,
        emptyFilesRemoved: 0,
    };

    walkDirectory(targetRoot, (filePath) => {
        const fileStats = fs.statSync(filePath);

        if (fileStats.size === 0) {
            if (filePath.endsWith('.md')) {
                const placeholder = `---\ntitle: ${deriveTitleFromFilename(filePath)}\nstatus: draft\nlast_updated: ${CURRENT_TIMESTAMP}\n---\n\n> [!NOTE]\n> TODO: Preencher conteúdo deste documento.\n`;
                fs.writeFileSync(filePath, placeholder);
                console.log(`📝 Placeholder atualizado: ${filePath}`);
                stats.placeholdersCreated += 1;
            } else {
                fs.unlinkSync(filePath);
                console.log(`🗑️ Removed empty file: ${filePath}`);
                stats.emptyFilesRemoved += 1;
            }
            return;
        }

        if (!filePath.endsWith('.md')) {
            return;
        }

        let content = fs.readFileSync(filePath, 'utf8');
        const originalContent = content;

        content = ensureFrontmatter(content, filePath);
        content = markPlaceholderContent(content);

        if (content !== originalContent) {
            fs.writeFileSync(filePath, content);
            stats.frontmatterUpdated += 1;
            console.log(`✏️ Post-processed: ${filePath}`);
        }
    });

    return stats;
}

function logPostProcessSummary(postProcessStats) {
    console.log('📊 Post-process summary:');
    console.log(`   • Frontmatter/placeholder atualizados: ${postProcessStats.frontmatterUpdated}`);
    console.log(`   • Placeholders criados (arquivos vazios .md): ${postProcessStats.placeholdersCreated}`);
    console.log(`   • Arquivos vazios removidos: ${postProcessStats.emptyFilesRemoved}`);
}

// --- Main Execution ---

function main() {
    console.log('🚀 Starting Documentation Generation (Model Based)...');
    console.log(`📦 Model Source: ${MODEL_DIR}`);
    console.log(`🎯 Target: ${TARGET_ROOT} (mode: ${EXECUTION_MODE})`);

    if (!fs.existsSync(MODEL_DIR)) {
        console.error('❌ Model directory not found! Please create .ai-doc/structure-model');
        process.exit(1);
    }

    // Clone the structure
    copyDirectoryStructure(MODEL_DIR, TARGET_ROOT);

    // Sync Templates (optional, but good for keeping templates updated)
    copyTemplates();

    // Post-processing (frontmatter, placeholders, cleanup)
    const postProcessStats = postProcessGeneratedDocs(TARGET_ROOT);
    logPostProcessSummary(postProcessStats);

    // Run automation scripts (tech stack builders, etc.)
    runAutomationScripts();

    console.log('✅ Documentation generation complete.');
}

main();
