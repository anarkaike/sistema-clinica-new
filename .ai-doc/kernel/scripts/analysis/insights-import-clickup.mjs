#!/usr/bin/env node

/**
 * Converte snapshots de tasks ClickUp em eventos para o pipeline de insights.
 * Espera arquivos em `.ai-doc/data/clickup/tasks.json`.
 */

import { promises as fs } from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..', '..', '..');
const CLICKUP_DIR = path.join(ROOT, 'data', 'clickup');
const TASKS_FILE = path.join(CLICKUP_DIR, 'tasks.json');
const EVENTS_DIR = path.join(ROOT, 'data', 'analysis', 'insights', 'events');

const statusSeverityMap = {
    blocked: 'high',
    'in review': 'medium',
    'in progress': 'medium',
    done: 'info'
};

const prioritySeverityMap = {
    urgent: 'critical',
    high: 'high',
    normal: 'medium',
    low: 'low'
};

function resolveSeverity(task) {
    const byStatus = statusSeverityMap[task.status?.toLowerCase?.()] ?? 'info';
    const byPriority = prioritySeverityMap[task.priority?.toLowerCase?.()] ?? 'info';

    return severityRank(byPriority) > severityRank(byStatus) ? byPriority : byStatus;
}

function severityRank(level) {
    const order = ['info', 'low', 'medium', 'high', 'critical'];
    return order.indexOf(level);
}

async function ensureDirs() {
    await fs.mkdir(CLICKUP_DIR, { recursive: true });
    await fs.mkdir(EVENTS_DIR, { recursive: true });
}

async function loadTasks() {
    try {
        const raw = await fs.readFile(TASKS_FILE, 'utf-8');
        const parsed = JSON.parse(raw);
        return Array.isArray(parsed) ? parsed : [];
    } catch (error) {
        if (error.code === 'ENOENT') {
            return [];
        }
        throw new Error(`Falha ao ler ${TASKS_FILE}: ${error.message}`);
    }
}

function taskToEvent(task) {
    const severity = resolveSeverity(task);
    const timestamp = task.updated_at ? new Date(task.updated_at).toISOString() : new Date().toISOString();

    const metadata = {
        priority: task.priority,
        due_date: task.due_date,
        assignees: task.assignees,
        blocking: task.blocking ?? false,
        tags: task.tags,
        risk_score: task.custom_fields?.risk_score
    };

    return {
        source: 'tasks',
        type: task.blocking ? 'blocking' : 'status',
        severity,
        message: `[ClickUp] ${task.name} (${task.status})`,
        timestamp,
        metadata: {
            ...metadata,
            task_id: task.id
        }
    };
}

function resolveOutputFile(tasks) {
    const newest = tasks.reduce((acc, event) => {
        return new Date(event.timestamp) > new Date(acc) ? event.timestamp : acc;
    }, new Date().toISOString());

    const dateLabel = newest.slice(0, 10).replace(/-/g, '');
    return path.join(EVENTS_DIR, `${dateLabel}-clickup.json`);
}

async function writeEvents(filePath, events) {
    let existing = [];
    try {
        const content = await fs.readFile(filePath, 'utf-8');
        const parsed = JSON.parse(content);
        existing = Array.isArray(parsed) ? parsed : [parsed];
    } catch (error) {
        if (error.code !== 'ENOENT') {
            throw error;
        }
    }

    const merged = [...existing, ...events];
    await fs.writeFile(filePath, JSON.stringify(merged, null, 2));
}

async function main() {
    await ensureDirs();

    const tasks = await loadTasks();

    if (!tasks.length) {
        console.log('Nenhuma task encontrada em tasks.json.');
        return;
    }

    const events = tasks.map(taskToEvent);
    const filePath = resolveOutputFile(events);
    await writeEvents(filePath, events);

    console.log(`✅ ${events.length} evento(s) gerado(s) a partir do ClickUp.`);
    console.log(`↳ Arquivo: ${path.relative(process.cwd(), filePath)}`);
}

main().catch((error) => {
    console.error('Erro ao importar tasks do ClickUp:', error);
    process.exit(1);
});
