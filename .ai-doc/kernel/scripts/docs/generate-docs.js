import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { spawnSync } from 'child_process';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// --- Configuration ---
const CONFIG_PATH = path.join(__dirname, '../config.json');

function loadConfig() {
    try {
        const data = fs.readFileSync(CONFIG_PATH, 'utf8');
        return JSON.parse(data);
    } catch (err) {
        console.error('❌ Error reading config.json:', err.message);
        process.exit(1);
    }
}

const config = loadConfig();
const PROJECT_ROOT = path.join(__dirname, '../../');
const SCRIPTS_ROOT = path.join(__dirname, '..');
const MODEL_DIR = path.join(PROJECT_ROOT, config.paths.structure_model);
const TARGET_ROOT = path.join(PROJECT_ROOT, config.paths.doc);
const TEMPLATE_DIR = path.join(PROJECT_ROOT, config.paths.templates);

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

// --- Main Execution ---

function runBuilders(builders = []) {
    if (!Array.isArray(builders) || builders.length === 0) {
        return;
    }

    console.log('🧩 Running configured builders...');
    builders
        .filter((builder) => builder?.enabled !== false)
        .forEach((builder) => {
            const builderPath = path.join(SCRIPTS_ROOT, builder.script);

            if (!fs.existsSync(builderPath)) {
                console.warn(`⚠️  Builder não encontrado: ${builderPath}`);
                return;
            }

            console.log(`   → Executando: ${builder.label ?? builder.script}`);
            const result = spawnSync('node', [builderPath], {
                stdio: 'inherit',
            });

            if (result.status !== 0) {
                console.error(`❌ Builder falhou: ${builder.label ?? builder.script}`);
                process.exit(result.status ?? 1);
            }
        });
}

function main() {
    console.log('🚀 Starting Documentation Generation (Model Based)...');
    console.log(`📦 Model Source: ${MODEL_DIR}`);
    console.log(`🎯 Target: ${TARGET_ROOT}`);

    if (!fs.existsSync(MODEL_DIR)) {
        console.error('❌ Model directory not found! Please create .ai-doc/structure-model');
        process.exit(1);
    }

    // Clone the structure
    copyDirectoryStructure(MODEL_DIR, TARGET_ROOT);

    // Sync Templates (optional, but good for keeping templates updated)
    copyTemplates();

    // Trigger downstream builders
    runBuilders(config.builders);

    console.log('✅ Documentation generation complete.');
}

main();
