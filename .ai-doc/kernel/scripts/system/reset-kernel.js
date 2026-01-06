import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import readline from 'readline';
import { spawnSync } from 'child_process';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const AI_DOC_ROOT = path.resolve(__dirname, '../../..');
const PROJECT_ROOT = path.resolve(AI_DOC_ROOT, '..');

const args = new Set(process.argv.slice(2));
const force = args.has('--force') || args.has('-f') || args.has('--yes');
const skipBoot = args.has('--no-boot') || args.has('--skip-boot');
const skipBuild = args.has('--no-build') || args.has('--skip-build');

const summary = [];

async function main() {
    console.log('♻️  AI Kernel Reset — Ritual de replantio da .ai-doc\n');

    const confirmed = await confirmIntent();
    if (!confirmed) {
        console.log('↩️  Reset abortado pelo operador.');
        process.exit(0);
    }

    ensureDocsWorkspaces();

    record('Tasks Queue', resetTasksQueue());
    record('Analysis Cache', resetAnalysisStores());
    record('Live-State', resetLiveState());
    record('Reports & Cache', resetReportsAndCache());
    record('Sensitive Stores', resetSensitiveStores());
    record('Queue', resetQueue());
    record('Identities', resetIdentities());
    record('Memory', resetMemoryArtifacts());

    if (!skipBoot) {
        record('Kernel Boot', runNodeScript(['.ai-doc/kernel/boot.cjs'], 'Kernel Boot'));
    } else {
        record('Kernel Boot', '⏭️  pulado (--no-boot)');
    }

    if (!skipBuild) {
        record('Kernel Build', runNodeScript(['.ai-doc/kernel/build.cjs'], 'Kernel Build'));
    } else {
        record('Kernel Build', '⏭️  pulado (--no-build)');
    }

    console.log('\n✅ Reset concluído. Resumo:');
    console.table(summary);
    console.log('\n🌱 Kernel limpo e pronto para um novo projeto.');
}

function record(action, detail) {
    summary.push({ Ação: action, Resultado: detail });
}

async function confirmIntent() {
    if (force) {
        return true;
    }

    const answer = await ask(
        'Este comando vai remover tasks, caches e credenciais locais. Digite "RESET" para continuar: '
    );
    return answer.trim().toUpperCase() === 'RESET';
}

function ask(prompt) {
    return new Promise((resolve) => {
        const rl = readline.createInterface({
            input: process.stdin,
            output: process.stdout
        });

        rl.question(prompt, (response) => {
            rl.close();
            resolve(response);
        });
    });
}

function resetTasksQueue() {
    const tasksDir = path.join(AI_DOC_ROOT, 'data/tasks');
    ensureDir(tasksDir);
    const preserved = new Set(['README.md', 'done']);
    const removed = removeEntriesExcept(tasksDir, preserved);

    const doneDir = path.join(tasksDir, 'done');
    const doneCleanup = emptyDirectory(doneDir).removed;

    return `${removed + doneCleanup} itens removidos (${relative(tasksDir)})`;
}

function resetAnalysisStores() {
    const analysisDir = path.join(AI_DOC_ROOT, 'data/analysis');
    ensureDir(analysisDir);
    const preserved = new Set(['README.md', 'findings', 'insights']);
    const removed = removeEntriesExcept(analysisDir, preserved);

    const findingsDir = path.join(analysisDir, 'findings');
    const insightsDir = path.join(analysisDir, 'insights');
    const findingsCleanup = emptyDirectory(findingsDir).removed;
    const insightsCleanup = emptyDirectory(insightsDir).removed;

    const activeStatePath = path.join(analysisDir, 'active-state.json');
    const payload = {
        project_name: path.basename(PROJECT_ROOT),
        summary: 'Cache reiniciado. Rode scanners para popular este arquivo.',
        generated_at: null
    };
    writeJson(activeStatePath, payload);

    return `${removed + findingsCleanup + insightsCleanup} itens removidos, active-state reiniciado`;
}

function resetLiveState() {
    const liveStateDir = path.join(AI_DOC_ROOT, 'data/live-state');
    ensureDir(liveStateDir);
    const removed = emptyDirectory(liveStateDir).removed;

    ensureDir(path.join(liveStateDir, 'windows'));
    const presencePath = path.join(liveStateDir, 'presence.json');
    writeJson(presencePath, {
        current_identity: null,
        current_dev: null,
        last_session_started_at: null
    });

    return `${removed} itens removidos, presence.json recriado`;
}

function resetReportsAndCache() {
    const cacheDir = path.join(AI_DOC_ROOT, 'data/cache');
    const reportsDir = path.join(AI_DOC_ROOT, 'data/reports');

    ensureDir(cacheDir);
    const cacheCleanup = emptyDirectory(cacheDir).removed;

    ensureDir(reportsDir);
    const reportsCleanup = emptyDirectory(reportsDir).removed;

    ensureDir(path.join(reportsDir, 'self-evolution'));
    ensureDir(path.join(reportsDir, 'self-evolution/.keep'));

    const placeholders = [
        {
            file: path.join(reportsDir, 'README.md'),
            content: [
                '# 📊 Reports — Placeholders',
                '',
                'Este diretório foi recriado automaticamente pelo reset.',
                'Os relatórios serão regenerados pelos scripts `ai:reports`/`ai:analyze`.'
            ].join('\n') + '\n'
        },
        {
            file: path.join(reportsDir, 'dashboard-report.md'),
            content: '# Dashboard Report\n\n> Será preenchido pelo script generate-dashboard.\n'
        },
        {
            file: path.join(reportsDir, 'lint-report.md'),
            content: '# Lint Report\n\n> Placeholder limpo. Execute `lint-docs` para regenerar.\n'
        },
        {
            file: path.join(reportsDir, 'tasks-movement-report.md'),
            content: '# Tasks Movement Report\n\n> Placeholder limpo. Execute `tasks-movement-report` para regenerar.\n'
        }
    ];

    placeholders.forEach(({ file, content }) => ensureFile(file, content));

    return `${cacheCleanup + reportsCleanup} arquivos apagados; placeholders recriados`;
}

function resetSensitiveStores() {
    const targets = ['data/mcp', 'data/clickup'].map((dir) => path.join(AI_DOC_ROOT, dir));
    let total = 0;
    targets.forEach((dir) => {
        ensureDir(dir);
        total += emptyDirectory(dir).removed;
    });
    return total ? `${total} credenciais/artefatos removidos` : 'Nada para limpar';
}

function resetQueue() {
    const queueDir = path.join(AI_DOC_ROOT, 'data/queue');
    ensureDir(queueDir);

    const queueMd = path.join(queueDir, 'queue.md');
    if (fs.existsSync(queueMd)) {
        fs.rmSync(queueMd, { force: true });
    }

    const inboxDir = path.join(queueDir, 'inbox');
    const archiveDir = path.join(queueDir, 'archive');
    ensureDir(inboxDir);
    ensureDir(archiveDir);

    const inboxReadme = path.join(inboxDir, 'README.md');
    ensureFile(
        inboxReadme,
        [
            '# Inbox Queue',
            '',
            'Cada arquivo representa uma entrada de queue.',
            'Use o template `tmp--queue--inbox.md`.'
        ].join('\n') + '\n'
    );

    const clearedInbox = removeEntriesExcept(inboxDir, new Set(['README.md']));
    const clearedArchive = emptyDirectory(archiveDir).removed;

    return `${clearedInbox + clearedArchive} itens removidos (${relative(queueDir)})`;
}

function resetIdentities() {
    const identityPath = path.join(AI_DOC_ROOT, 'data/identity/identities.json');
    writeJson(identityPath, { active: [], archived: [] });
    return 'identities.json limpo';
}

function resetMemoryArtifacts() {
    const memoryDir = path.join(AI_DOC_ROOT, 'data/memory');
    ensureDir(memoryDir);

    const projectStatePath = path.join(memoryDir, 'project-state.json');
    const today = new Date().toISOString().split('T')[0];
    writeJson(projectStatePath, {
        project_name: path.basename(PROJECT_ROOT),
        current_phase: 'Discovery',
        sprint: {
            number: 0,
            goal: 'Inicialização automática',
            start_date: today,
            end_date: null
        },
        active_task: null,
        active_epics: [],
        last_updated: today,
        last_boot: null
    });

    const memoryLogPath = path.join(memoryDir, 'memory-log.md');
    writeText(
        memoryLogPath,
        [
            '# 🧾 Memory Log',
            '',
            '> Registre aqui eventos importantes (auditorias, mudanças de stack, decisões).'
        ].join('\n') + '\n'
    );

    return 'project-state.json e memory-log.md reiniciados';
}

function runNodeScript(nodeArgs, label) {
    console.log(`\n▶️  ${label}`);
    const result = spawnSync('node', nodeArgs, {
        cwd: PROJECT_ROOT,
        stdio: 'inherit'
    });

    if (result.status !== 0) {
        throw new Error(`${label} falhou com código ${result.status}`);
    }

    return 'executado';
}

function emptyDirectory(dir, preserveList = []) {
    ensureDir(dir);
    const preserve = new Set(preserveList);
    return { removed: removeEntriesExcept(dir, preserve) };
}

function removeEntriesExcept(dir, preserve = new Set()) {
    if (!fs.existsSync(dir)) {
        return 0;
    }

    const entries = fs.readdirSync(dir);
    let removed = 0;

    entries.forEach((entry) => {
        if (preserve.has(entry)) {
            return;
        }

        const target = path.join(dir, entry);
        fs.rmSync(target, { recursive: true, force: true });
        removed += 1;
    });

    return removed;
}

function writeJson(filePath, payload) {
    writeText(filePath, JSON.stringify(payload, null, 2) + '\n');
}

function writeText(filePath, content) {
    ensureDir(path.dirname(filePath));
    fs.writeFileSync(filePath, content, 'utf8');
}

function ensureFile(filePath, content = '') {
    if (!fs.existsSync(filePath)) {
        writeText(filePath, content);
    }
}

function ensureDocsWorkspaces() {
    ensureDir(path.join(PROJECT_ROOT, 'docs-sandbox'));
    ensureDir(path.join(PROJECT_ROOT, 'docs', '55--tech-stack'));
}

function ensureDir(dirPath) {
    fs.mkdirSync(dirPath, { recursive: true });
}

function relative(target) {
    return path.relative(PROJECT_ROOT, target);
}

main().catch((error) => {
    console.error('\n❌ Erro durante o reset:', error.message);
    process.exit(1);
});
