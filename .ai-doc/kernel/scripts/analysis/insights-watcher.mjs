#!/usr/bin/env node

/**
 * MVP do watcher de insights.
 * Consolida eventos em `.ai-doc/data/analysis/insights/events`
 * e gera um snapshot agregado em `insights.json`.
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
const OUTPUT_FILE = path.join(INSIGHTS_DIR, 'insights.json');

const severityOrder = ['info', 'low', 'medium', 'high', 'critical'];

const args = process.argv.slice(2);
const intervalSec = Number(getArg('--interval')) || 300;
const once = args.includes('--once');

let stopping = false;
let timer = null;

async function ensureDirectories() {
    for (const dir of [INSIGHTS_DIR, EVENTS_DIR]) {
        try {
            await fs.mkdir(dir, { recursive: true });
        } catch (error) {
            throw new Error(`Não foi possível garantir diretório ${dir}: ${error.message}`);
        }
    }
}

async function loadEvents() {
    let files;
    try {
        files = await fs.readdir(EVENTS_DIR);
    } catch (error) {
        throw new Error(`Falha ao listar eventos: ${error.message}`);
    }

    const jsonFiles = files.filter((file) => file.endsWith('.json'));

    const events = [];

    for (const file of jsonFiles) {
        const filePath = path.join(EVENTS_DIR, file);
        try {
            const content = await fs.readFile(filePath, 'utf-8');
            const parsed = JSON.parse(content);
            if (Array.isArray(parsed)) {
                parsed.forEach((event, idx) => events.push(normalizeEvent(event, `${file}#${idx}`)));
            } else {
                events.push(normalizeEvent(parsed, file));
            }
        } catch (error) {
            console.warn(`⚠️  Ignorando ${file}: ${error.message}`);
        }
    }

    return events;
}

function normalizeEvent(rawEvent, originLabel) {
    const base = {
        source: rawEvent.source ?? 'unknown',
        type: rawEvent.type ?? 'generic',
        severity: rawEvent.severity ?? 'info',
        message: rawEvent.message ?? 'Evento sem descrição.',
        timestamp: rawEvent.timestamp ?? new Date().toISOString(),
        metadata: rawEvent.metadata ?? {},
        origin: originLabel
    };

    if (!severityOrder.includes(base.severity)) {
        base.severity = 'info';
    }

    return base;
}

function aggregate(events) {
    const summary = {
        generated_at: new Date().toISOString(),
        totals: {
            events: events.length,
            by_source: {},
            by_severity: {}
        },
        latest_events: {},
        alerts: [],
        recommended_actions: []
    };

    const actions = new Set();

    for (const event of events) {
        summary.totals.by_source[event.source] = (summary.totals.by_source[event.source] ?? 0) + 1;
        summary.totals.by_severity[event.severity] =
            (summary.totals.by_severity[event.severity] ?? 0) + 1;

        const latest = summary.latest_events[event.source];
        if (!latest || new Date(event.timestamp) > new Date(latest.timestamp)) {
            summary.latest_events[event.source] = event;
        }

        if (['high', 'critical'].includes(event.severity)) {
            summary.alerts.push({
                source: event.source,
                type: event.type,
                severity: event.severity,
                message: event.message,
                timestamp: event.timestamp
            });
        }

        inferActions(event, actions);
    }

    summary.recommended_actions = Array.from(actions);

    const highestSeverity = events.reduce((current, event) => {
        return severityOrder.indexOf(event.severity) > severityOrder.indexOf(current)
            ? event.severity
            : current;
    }, 'info');

    summary.overall_risk = highestSeverity;

    return summary;
}

function inferActions(event, actionsSet) {
    if (event.source === 'ci' && event.type.includes('test')) {
        actionsSet.add('Reexecutar a suíte de testes e investigar casos quebrados.');
    }

    if (event.source === 'ci' && event.type.includes('build')) {
        actionsSet.add('Inspecionar pipeline CI/CD para falhas de build ou dependências.');
    }

    if (event.source === 'logs' && ['high', 'critical'].includes(event.severity)) {
        actionsSet.add('Revisar logs no Laravel Boost e abrir task para erro crítico.');
    }

    if (event.source === 'tasks' && event.metadata?.blocking) {
        actionsSet.add('Desbloquear tasks estratégicas no ClickUp antes do próximo deploy.');
    }

    if (event.source === 'analysis' && event.type.includes('architecture')) {
        actionsSet.add('Rodar scanners arquiteturais e priorizar refactors apontados.');
    }
}

async function writeInsights(data) {
    try {
        await fs.writeFile(OUTPUT_FILE, JSON.stringify(data, null, 2));
    } catch (error) {
        throw new Error(`Falha ao escrever ${OUTPUT_FILE}: ${error.message}`);
    }
}

async function runOnce(reason = 'execução manual') {
    console.log(`[insights-watch] Rodando (${reason})...`);
    await ensureDirectories();
    const events = await loadEvents();

    if (!events.length) {
        console.log('[insights-watch] Nenhum evento encontrado. insights.json não será atualizado.');
        return;
    }

    const summary = aggregate(events);
    await writeInsights(summary);

    console.log(`[insights-watch] ✅ Insights atualizados com ${events.length} evento(s).`);
    console.table(summary.totals.by_severity);
}

function scheduleNext() {
    if (stopping) return;
    clearTimeout(timer);
    timer = setTimeout(() => {
        runOnce('intervalo').catch((error) => console.error('[insights-watch] Erro na execução periódica:', error));
        scheduleNext();
    }, intervalSec * 1000);
}

function getArg(flag) {
    const entry = args.find((arg) => arg.startsWith(`${flag}=`));
    return entry ? entry.split('=')[1] : null;
}

function setupWatchMode() {
    process.on('SIGINT', () => {
        stopping = true;
        clearTimeout(timer);
        console.log('[insights-watch] Encerrando watcher...');
        process.exit(0);
    });
    process.on('SIGTERM', () => {
        stopping = true;
        clearTimeout(timer);
        console.log('[insights-watch] Encerrando watcher...');
        process.exit(0);
    });

    scheduleNext();
}

runOnce(once ? 'execução única (--once)' : 'inicialização').catch((error) => {
    console.error('[insights-watch] Erro ao executar watcher:', error);
    if (once) {
        process.exit(1);
    }
});

if (!once) {
    console.log(`[insights-watch] Loop ativado (intervalo ${intervalSec}s).`);
    setupWatchMode();
}
