#!/usr/bin/env node
/**
 * Executa o ranking de auto priorização em loop.
 * Opções:
 *  --interval=<segundos> (default 300)
 *  --top=<n> (default 5)
 *  --format=<table|json> (default json)
 *  --runs=<n> limita execuções (útil para testes)
 */

const path = require('path');
const { spawn } = require('child_process');

const args = parseArgs(process.argv.slice(2));
const intervalSec = Number(args.interval ?? args.i ?? 300);
const maxRuns = args.runs ? Number(args.runs) : null;
const top = args.top ?? 5;
const format = args.format ?? 'json';

let runs = 0;
let timer = null;
let stopping = false;

process.on('SIGINT', stop);
process.on('SIGTERM', stop);

runNow();

function runNow() {
    if (stopping) return;
    runs += 1;
    const timestamp = new Date().toISOString();
    console.log(`[AutoPriority Watch] Execução #${runs} (${timestamp})`);

    const scriptPath = path.join(__dirname, 'evaluate-priority.cjs');
    const childArgs = [`--top=${top}`, `--format=${format}`];

    const child = spawn('node', [scriptPath, ...childArgs], {
        stdio: 'inherit',
    });

    child.on('exit', (code) => {
        if (stopping) return;
        if (code !== 0) {
            console.warn(`[AutoPriority Watch] Execução finalizada com código ${code}`);
        }

        if (maxRuns && runs >= maxRuns) {
            console.log('[AutoPriority Watch] Limite de execuções atingido. Encerrando.');
            process.exit(code ?? 0);
            return;
        }

        scheduleNext();
    });
}

function scheduleNext() {
    clearTimeout(timer);
    timer = setTimeout(runNow, intervalSec * 1000);
}

function stop() {
    stopping = true;
    clearTimeout(timer);
    console.log('[AutoPriority Watch] Encerrando watcher...');
    process.exit(0);
}

function parseArgs(argv) {
    const options = {};
    argv.forEach((arg) => {
        if (arg.startsWith('--')) {
            const [key, value] = arg.slice(2).split('=');
            options[key] = value ?? true;
        }
    });
    return options;
}
