#!/usr/bin/env node

/**
 * CLI para registrar rapidamente eventos no pipeline de insights.
 *
 * Exemplo:
 * node .ai-doc/kernel/scripts/analysis/insights-add-event.mjs \
 *   --source ci --type tests --severity high \
 *   --message "Playwright quebrou" \
 *   --metadata '{"suite":"dashboard","failures":2}'
 */

import { promises as fs } from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const INSIGHTS_DIR = path.resolve(
    __dirname,
    '..',
    '..',
    '..',
    'data',
    'analysis',
    'insights'
);
const EVENTS_DIR = path.join(INSIGHTS_DIR, 'events');

const severityOrder = ['info', 'low', 'medium', 'high', 'critical'];

async function ensureDirs() {
    try {
        await fs.mkdir(EVENTS_DIR, { recursive: true });
    } catch (error) {
        throw new Error(`Não foi possível criar diretórios de insights: ${error.message}`);
    }
}

function parseArgs() {
    const args = process.argv.slice(2);
    const options = {};

    for (let i = 0; i < args.length; i++) {
        const current = args[i];
        if (!current.startsWith('--')) continue;
        const key = current.replace(/^--/, '');
        const value = args[i + 1];
        if (value?.startsWith('--') || value === undefined) {
            throw new Error(`Faltando valor para --${key}`);
        }
        options[key] = value;
        i++;
    }

    const required = ['source', 'type', 'severity', 'message'];
    for (const key of required) {
        if (!options[key]) {
            throw new Error(`Parâmetro obrigatório ausente: --${key}`);
        }
    }

    if (!severityOrder.includes(options.severity)) {
        throw new Error(`Severidade inválida. Use: ${severityOrder.join(', ')}`);
    }

    const timestamp = options.timestamp ? new Date(options.timestamp) : new Date();
    if (Number.isNaN(timestamp.valueOf())) {
        throw new Error('Timestamp inválido. Use formato ISO 8601.');
    }

    let metadata = {};
    if (options.metadata) {
        try {
            metadata = JSON.parse(options.metadata);
        } catch (error) {
            throw new Error(`Metadata inválida (JSON): ${error.message}`);
        }
    }

    return {
        source: options.source,
        type: options.type,
        severity: options.severity,
        message: options.message,
        timestamp: timestamp.toISOString(),
        metadata
    };
}

function resolveFileName(event) {
    const date = new Date(event.timestamp);
    const dateLabel = date.toISOString().slice(0, 10).replace(/-/g, '');
    const slug = event.source.replace(/[^a-z0-9-]/gi, '').toLowerCase() || 'misc';
    return path.join(EVENTS_DIR, `${dateLabel}-${slug}.json`);
}

async function appendEvent(filePath, event) {
    let current = [];
    try {
        const content = await fs.readFile(filePath, 'utf-8');
        current = JSON.parse(content);
        if (!Array.isArray(current)) {
            current = [current];
        }
    } catch (error) {
        if (error.code !== 'ENOENT') {
            throw new Error(`Não foi possível ler ${filePath}: ${error.message}`);
        }
    }

    current.push(event);
    await fs.writeFile(filePath, JSON.stringify(current, null, 2));
}

async function main() {
    await ensureDirs();
    const event = parseArgs();
    const filePath = resolveFileName(event);

    await appendEvent(filePath, event);

    console.log('✅ Evento registrado em', path.relative(process.cwd(), filePath));
    console.table([
        {
            source: event.source,
            type: event.type,
            severity: event.severity,
            timestamp: event.timestamp
        }
    ]);
}

main().catch((error) => {
    console.error('Erro ao registrar evento:', error.message);
    process.exit(1);
});
