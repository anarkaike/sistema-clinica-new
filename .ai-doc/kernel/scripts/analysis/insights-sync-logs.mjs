#!/usr/bin/env node

/**
 * Automatiza a ingestão de logs Laravel:
 * 1. Executa `php artisan ai:logs` para coletar erros/avisos recentes.
 * 2. Salva snapshot em `.ai-doc/data/laravel/logs/errors.json`.
 * 3. Converte em eventos (`insights-import-laravel-logs`).
 */

import { execFileSync } from 'child_process';
import { promises as fs } from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const SCRIPT_DIR = path.dirname(fileURLToPath(import.meta.url));
const AI_DOC_ROOT = path.resolve(SCRIPT_DIR, '..', '..', '..');
const PROJECT_ROOT = path.resolve(AI_DOC_ROOT, '..');
const LOGS_SNAPSHOT = path.join(PROJECT_ROOT, '.ai-doc', 'data', 'laravel', 'logs', 'errors.json');
const IMPORT_SCRIPT = path.join(SCRIPT_DIR, 'insights-import-laravel-logs.mjs');

async function ensureDirs() {
    await fs.mkdir(path.dirname(LOGS_SNAPSHOT), { recursive: true });
}

function runArtisanLogs() {
    const args = [
        'artisan',
        'ai:logs',
        '--levels=critical,error,warning',
        '--source=backend',
        '--limit=500',
    ];

    const output = execFileSync('php', args, {
        cwd: PROJECT_ROOT,
        encoding: 'utf8',
    });

    return JSON.parse(output);
}

function normalizeEntries(json) {
    const rawLogs = json?.sources?.backend?.raw_logs ?? [];
    return rawLogs.map((entry) => ({
        timestamp: entry.timestamp ?? json?.meta?.global?.generated_at ?? new Date().toISOString(),
        level: entry.level ?? 'error',
        message: entry.message ?? entry.raw ?? 'Log sem mensagem',
        channel: 'backend',
        context: entry.context ?? {},
        extra: {},
    }));
}

async function writeSnapshot(entries) {
    await fs.writeFile(LOGS_SNAPSHOT, JSON.stringify(entries, null, 2));
    console.log(`🗂️ Snapshot salvo em ${path.relative(process.cwd(), LOGS_SNAPSHOT)}`);
}

function runImportScript() {
    execFileSync('node', [IMPORT_SCRIPT], {
        cwd: PROJECT_ROOT,
        stdio: 'inherit',
    });
}

async function main() {
    await ensureDirs();
    const result = runArtisanLogs();
    const entries = normalizeEntries(result);

    if (!entries.length) {
        console.log('Nenhum log retornado pelo AiLogProcessor.');
        return;
    }

    await writeSnapshot(entries);
    runImportScript();
}

main().catch((error) => {
    console.error('Erro ao sincronizar logs:', error.message);
    process.exit(1);
});
