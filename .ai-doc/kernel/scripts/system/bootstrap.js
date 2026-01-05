import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { spawnSync } from 'child_process';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const AI_DOC_ROOT = path.resolve(__dirname, '../../..');
const PROJECT_ROOT = path.resolve(AI_DOC_ROOT, '..');
const CACHE_MAX_AGE_DAYS = 2;

const paths = {
    manifest: path.join(AI_DOC_ROOT, 'ai-package.json'),
    instructions: path.join(AI_DOC_ROOT, 'ai-instructions.md'),
    projectState: path.join(AI_DOC_ROOT, 'data/memory/project-state.json'),
    activeState: path.join(AI_DOC_ROOT, 'data/analysis/active-state.json'),
};

const log = (msg) => console.log(`• ${msg}`);
const warn = (msg) => console.warn(`⚠️ ${msg}`);

function runCommand(command, args, label) {
    log(`Executando ${label}...`);
    const result = spawnSync(command, args, {
        cwd: PROJECT_ROOT,
        stdio: 'inherit'
    });

    if (result.status !== 0) {
        throw new Error(`Falha ao executar ${label}`);
    }
}

function ensureManifest() {
    if (!fs.existsSync(paths.manifest)) {
        throw new Error('Manifesto (.ai-doc/ai-package.json) não encontrado.');
    }

    return JSON.parse(fs.readFileSync(paths.manifest, 'utf8'));
}

function ensureKernelDataStores(manifest) {
    const dataDir = path.join(AI_DOC_ROOT, 'data');

    manifest.modules.forEach(mod => {
        const modStore = path.join(dataDir, mod.replace('___', ''));
        if (!fs.existsSync(modStore)) {
            log(`Criando datastore para ${mod}...`);
            fs.mkdirSync(modStore, { recursive: true });
        }
    });
}

function ensureKernelBuild() {
    if (!fs.existsSync(paths.instructions)) {
        runCommand('node', ['.ai-doc/kernel/build.cjs'], 'AI Compiler (ai:build)');
    }
}

function ensureProjectState() {
    if (!fs.existsSync(paths.projectState)) {
        log('Criando project-state.json padrão...');
        const payload = {
            project_name: path.basename(PROJECT_ROOT),
            current_phase: 'Discovery',
            sprint: {
                number: 0,
                goal: 'Inicialização automática',
                start_date: new Date().toISOString().split('T')[0],
                end_date: null
            },
            active_task: null,
            last_updated: new Date().toISOString().split('T')[0]
        };
        fs.mkdirSync(path.dirname(paths.projectState), { recursive: true });
        fs.writeFileSync(paths.projectState, JSON.stringify(payload, null, 2));
        return payload;
    }

    const data = JSON.parse(fs.readFileSync(paths.projectState, 'utf8'));
    data.last_boot = new Date().toISOString();
    fs.writeFileSync(paths.projectState, JSON.stringify(data, null, 2));
    return data;
}

function isStale(filePath) {
    if (!fs.existsSync(filePath)) {
        return true;
    }

    const stats = fs.statSync(filePath);
    const ageInDays = (Date.now() - stats.mtimeMs) / (1000 * 60 * 60 * 24);
    return ageInDays > CACHE_MAX_AGE_DAYS;
}

function refreshActiveStateIfNeeded() {
    if (isStale(paths.activeState)) {
        log('Cache active-state ausente ou desatualizado. Reexecutando scanner...');
        runCommand('node', ['.ai-doc/kernel/scripts/reports/analyze-project.js'], 'Scanner de Projeto (ai:analyze)');
        return 'Atualizado';
    }

    return 'Atual';
}

function summarize(status) {
    console.log('\n✅ Bootstrap concluído');
    console.table(status);
}

function main() {
    console.log('🚀 Iniciando AI Bootstrap (Hyper-Connected Kernel)');

    const manifest = ensureManifest();
    ensureKernelDataStores(manifest);
    runCommand('node', ['.ai-doc/kernel/boot.cjs'], 'Kernel Boot');
    ensureKernelBuild();
    const projectState = ensureProjectState();
    const cacheStatus = refreshActiveStateIfNeeded();

    summarize({
        'Kernel Version': manifest.system_version,
        'Módulos Ativos': manifest.modules.length,
        'Projeto': projectState.project_name,
        'Cache (active-state)': cacheStatus,
        'Última atualização': projectState.last_updated
    });
}

try {
    main();
} catch (error) {
    warn(error.message);
    process.exit(1);
}
