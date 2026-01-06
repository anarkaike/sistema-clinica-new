#!/usr/bin/env node

/**
 * Serviço contínuo para `auto-mode`.
 * - Reinicia o `auto-mode.js` automaticamente quando o ciclo termina ou falha.
 * - Observa mudanças no arquivo `auto-mode.js` e reinicia o processo (estilo HMR).
 * - Pode ser combinado com `node --watch` ou nodemon para reiniciar o serviço inteiro.
 */

import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { randomUUID } from 'node:crypto';
import { PATHS, writeJsonEnsured } from '../orchestration/helpers.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const autoModeScript = path.resolve(__dirname, 'auto-mode.js');
const passthroughArgs = process.argv.slice(2);
const serviceId = randomUUID();

let child = null;
let stopped = false;
let restartTimer = null;

function log(message) {
    console.log(`[auto-mode-service] ${message}`);
}

function recordEvent(status, extra = {}) {
    const timestamp = new Date().toISOString();
    const payload = {
        id: randomUUID(),
        service_id: serviceId,
        status,
        timestamp,
        scope: passthroughArgs.join(' ') || null,
        ...extra,
    };
    const fileName = `event-${timestamp.replace(/[:.]/g, '-')}.json`;
    const filePath = path.join(PATHS.eventsDir, fileName);
    writeJsonEnsured(filePath, payload).catch((error) => {
        log(`⚠️  Falha ao registrar evento (${status}): ${error.message}`);
    });
}

function launchAutoMode() {
    if (stopped) return;

    log(`Iniciando auto-mode (${['node', autoModeScript, ...passthroughArgs].join(' ')})`);
    child = spawn('node', [autoModeScript, ...passthroughArgs], {
        stdio: 'inherit',
    });
    recordEvent('started');

    child.on('exit', (code, signal) => {
        if (stopped) return;
        log(`Processo finalizado (code=${code}, signal=${signal}). Reiniciando em 2s...`);
        recordEvent(code === 0 ? 'completed' : 'exited', { code, signal });
        scheduleRestart(2000);
    });

    child.on('error', (error) => {
        log(`Erro ao iniciar auto-mode: ${error.message}`);
        recordEvent('error', { message: error.message });
        scheduleRestart(2000);
    });
}

function scheduleRestart(delay = 500, reason = 'reinicialização solicitada') {
    if (stopped) return;
    if (restartTimer) return;

    restartTimer = setTimeout(() => {
        restartTimer = null;
        if (!child) {
            launchAutoMode();
            return;
        }

        log(`${reason}. Reiniciando processo...`);
        child.once('exit', () => {
            child = null;
            launchAutoMode();
        });
        child.kill('SIGINT');
    }, delay);
}

function shutdown() {
    if (stopped) return;
    stopped = true;
    log('Encerrando serviço...');
    recordEvent('stopped');
    if (restartTimer) {
        clearTimeout(restartTimer);
        restartTimer = null;
    }
    if (child) {
        child.once('exit', () => process.exit(0));
        child.kill('SIGINT');
    } else {
        process.exit(0);
    }
}

function watchAutoModeFile() {
    if (!fs.existsSync(autoModeScript)) {
        log(`Arquivo auto-mode.js não encontrado em ${autoModeScript}`);
        return;
    }

    log('Observando alterações em auto-mode.js para hot-restart...');
    let debounce = null;
    fs.watch(autoModeScript, () => {
        if (debounce) clearTimeout(debounce);
        debounce = setTimeout(() => {
            if (stopped) return;
            scheduleRestart(0, 'Mudança detectada em auto-mode.js');
        }, 200);
    });
}

function main() {
    process.on('SIGINT', shutdown);
    process.on('SIGTERM', shutdown);

    watchAutoModeFile();
    launchAutoMode();
}

main();
