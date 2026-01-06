#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const { exec } = require('child_process');
const util = require('util');

const execPromise = util.promisify(exec);

const PROJECT_ROOT = process.cwd();
const WATCH_TARGETS = [
    '.ai-doc/data/tasks',
    '.ai-doc/data/reports',
    '.ai-doc/data/orchestration',
    '.ai-doc/data/live-state',
    '.ai-doc/data/identity',
    '.ai-doc/data/queue',
    '.ai-doc/data/live-state/events',
];
const DEBOUNCE_MS = 1200;
const PATTERNS = [
    { pattern: /\.ai-doc\/data\/tasks/, actions: ['dashboard', 'telemetry', 'story', 'feed'] },
    { pattern: /\.ai-doc\/data\/reports/, actions: ['dashboard', 'telemetry', 'story', 'feed'] },
    { pattern: /\.ai-doc\/data\/orchestration\/manifesto\.md/, actions: ['telemetry', 'story', 'feed'] },
    { pattern: /\.ai-doc\/data\/orchestration\/playbooks/, actions: ['telemetry', 'story', 'feed'] },
    { pattern: /\.ai-doc\/data\/orchestration\/dashboard\.md/, actions: [] },
    { pattern: /\.ai-doc\/data\/orchestration\/journal/, actions: [] },
    { pattern: /\.ai-doc\/data\/live-state\/events/, actions: ['story', 'telemetry'] },
    { pattern: /\.ai-doc\/data\/live-state/, actions: ['telemetry', 'story', 'feed'] },
    { pattern: /\.ai-doc\/data\/identity/, actions: ['telemetry', 'story'] },
    { pattern: /\.ai-doc\/data\/queue/, actions: ['telemetry', 'story'] },
];
const ACTION_COMMANDS = {
    dashboard: 'npm run ai:dashboard',
    telemetry: 'npm run ai:telemetry',
    story: 'npm run ai:story:daily',
    feed: 'npm run ai:telemetry:feed',
};
const IGNORE_PATTERNS = [
    /dashboard-report\.md$/,
    /latest-telemetry\.md$/,
    /telemetry-latest\.json$/,
    /telemetry-prev\.json$/,
    /\/journal\/story-/,
    /\/journal\/telemetry-/,
    /feed\.json$/,
];

let debounceTimer = null;
let running = false;
let rerunRequested = false;
let pendingTasks = new Set();

function log(message) {
    console.log(`[reports-watch] ${message}`);
}

function registerActionsForPath(filePath) {
    const normalized = filePath.replace(/\\/g, '/');
    let matched = false;
    for (const { pattern, actions } of PATTERNS) {
        if (pattern.test(normalized)) {
            actions.forEach((action) => pendingTasks.add(action));
            matched = true;
        }
    }
    if (!matched) {
        pendingTasks.add('telemetry');
    }
}

async function runReports(trigger = 'change detectado') {
    if (running) {
        rerunRequested = true;
        return;
    }
    if (pendingTasks.size === 0) {
        return;
    }

    running = true;
    rerunRequested = false;

    const commands = Array.from(pendingTasks)
        .map((action) => ACTION_COMMANDS[action])
        .filter(Boolean);

    if (commands.length === 0) {
        pendingTasks.clear();
        running = false;
        return;
    }

    log(`Executando (${trigger}) → ${commands.join(', ')}`);

    const results = await Promise.allSettled(
        commands.map((command) =>
            execPromise(command, { cwd: PROJECT_ROOT }).then(
                ({ stdout, stderr }) => {
                    if (stdout?.trim()) process.stdout.write(stdout);
                    if (stderr?.trim()) process.stderr.write(stderr);
                    log(`✅ ${command} concluído`);
                },
                (error) => {
                    log(`❌ ${command} falhou: ${error.message}`);
                    if (error.stdout) process.stdout.write(error.stdout);
                    if (error.stderr) process.stderr.write(error.stderr);
                },
            ),
        ),
    );

    const rejected = results.filter((result) => result.status === 'rejected');
    if (rejected.length) {
        log(`⚠️  ${rejected.length} comandos falharam durante o ciclo.`);
    }

    running = false;
    pendingTasks.clear();
    if (rerunRequested) {
        runReports('execução pendente').catch((error) => log(`❌ Falha no rerun: ${error.message}`));
    }
}

function scheduleRun(reason) {
    if (debounceTimer) {
        clearTimeout(debounceTimer);
    }
    if (pendingTasks.size === 0) {
        return;
    }
    debounceTimer = setTimeout(() => {
        debounceTimer = null;
        runReports(reason).catch((error) => log(`❌ Falha ao executar watcher: ${error.message}`));
    }, DEBOUNCE_MS);
}

function shouldIgnore(filename) {
    return IGNORE_PATTERNS.some((pattern) => pattern.test(filename));
}

function watchDirectory(relativePath) {
    const absolutePath = path.join(PROJECT_ROOT, relativePath);
    if (!fs.existsSync(absolutePath)) {
        log(`(skip) Diretório não encontrado: ${relativePath}`);
        return;
    }

    log(`👁️  Observando ${relativePath}`);
    try {
        fs.watch(absolutePath, { recursive: true }, (eventType, filename) => {
            const combined = path.join(relativePath, filename || '');
            if (!filename || shouldIgnore(combined)) return;
            registerActionsForPath(combined);
            scheduleRun(combined);
        });
    } catch (error) {
        log(`⚠️  Não foi possível observar ${relativePath}: ${error.message}`);
    }
}

function main() {
    process.on('SIGINT', () => {
        log('Encerrando watcher...');
        process.exit(0);
    });

    WATCH_TARGETS.forEach(watchDirectory);

    pendingTasks = new Set(['dashboard', 'telemetry', 'story', 'feed']);
    runReports('inicialização').catch((error) => log(`❌ Falha na inicialização: ${error.message}`));
}

main();
