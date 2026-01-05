#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const { exec } = require('child_process');

const PROJECT_ROOT = process.cwd();
const WATCH_TARGETS = [
    '.ai-doc/data/tasks',
    '.ai-doc/data/reports',
    '.ai-doc/data/orchestration',
    '.ai-doc/data/live-state',
    '.ai-doc/data/identity',
    '.ai-doc/data/queue',
];
const DEBOUNCE_MS = 1500;
const PATTERNS = [
    { pattern: /\.ai-doc\/data\/tasks/, actions: ['dashboard', 'telemetry', 'story', 'feed'] },
    { pattern: /\.ai-doc\/data\/reports/, actions: ['dashboard', 'telemetry', 'story', 'feed'] },
    { pattern: /\.ai-doc\/data\/orchestration/, actions: ['telemetry', 'story', 'feed'] },
    { pattern: /\.ai-doc\/data\/live-state/, actions: ['telemetry', 'story', 'feed'] },
    { pattern: /\.ai-doc\/data\/identity/, actions: ['telemetry', 'story'] },
    { pattern: /\.ai-doc\/data\/queue/, actions: ['telemetry', 'story'] },
];

let debounceTimer = null;
let running = false;
let rerunRequested = false;
let pendingTasks = new Set();

function log(message) {
    console.log(`[reports-watch] ${message}`);
}

function runReports(trigger = 'change detectado') {
    if (running) {
        rerunRequested = true;
        return;
    }

    running = true;
    rerunRequested = false;

    const commands = [];
    if (pendingTasks.has('dashboard')) {
        commands.push('npm run ai:dashboard');
    }
    if (pendingTasks.has('telemetry')) {
        commands.push('npm run ai:telemetry');
    }
    if (pendingTasks.has('story')) {
        commands.push('npm run ai:story:daily');
    }
    if (pendingTasks.has('feed')) {
        commands.push('npm run ai:telemetry:feed');
    }
    if (commands.length === 0) {
        pendingTasks.clear();
        running = false;
        return;
    }

    log(`Executando (${trigger}): ${commands.join(' && ')}`);
    const child = exec(commands.join(' && '), { cwd: PROJECT_ROOT }, (error, stdout, stderr) => {
        if (stdout?.trim()) {
            process.stdout.write(stdout);
        }
        if (stderr?.trim()) {
            process.stderr.write(stderr);
        }
        if (error) {
            log(`❌ Falha ao gerar dashboard: ${error.message}`);
        } else {
            log('✅ Dashboard atualizado automaticamente.');
        }

        running = false;
        if (rerunRequested) {
            runReports('execução pendente');
        }
    });

    child.on('error', (error) => {
        log(`❌ Erro ao executar ai:dashboard: ${error.message}`);
        running = false;
    });
}

function scheduleRun(reason) {
    if (debounceTimer) {
        clearTimeout(debounceTimer);
    }
    debounceTimer = setTimeout(() => {
        debounceTimer = null;
        runReports(reason);
    }, DEBOUNCE_MS);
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
            if (!filename) return;
            if (filename.includes('dashboard-report.md')) return;
            scheduleRun(`${relativePath}/${filename}`);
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

    // Primeira geração ao iniciar o watcher
    runReports('inicialização');
}

main();
