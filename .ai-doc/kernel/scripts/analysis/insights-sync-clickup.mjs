#!/usr/bin/env node

/**
 * Sincroniza tasks do ClickUp para `.ai-doc/data/clickup/tasks.json`
 * e converte em eventos de insights.
 */

import { execSync } from 'child_process';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const SCRIPT_DIR = path.dirname(fileURLToPath(import.meta.url));
const AI_DOC_ROOT = path.resolve(SCRIPT_DIR, '..', '..', '..');
const PROJECT_ROOT = path.resolve(AI_DOC_ROOT, '..');
const CLICKUP_CACHE = path.join(PROJECT_ROOT, '.ai-doc', 'data', 'clickup', 'tasks.json');
const IMPORT_SCRIPT = path.join(SCRIPT_DIR, 'insights-import-clickup.mjs');

const TOKEN = process.env.CLICKUP_API_TOKEN || process.env.CLICKUP_TOKEN;
const LIST_ID = process.env.CLICKUP_LIST_INSIGHTS; // configure no .env

if (!TOKEN) {
    console.error('Defina CLICKUP_API_TOKEN ou CLICKUP_TOKEN para sincronizar tasks.');
    process.exit(1);
}

if (!LIST_ID) {
    console.error('Defina CLICKUP_LIST_INSIGHTS com o ID da lista que deseja monitorar.');
    process.exit(1);
}

async function ensureDirs() {
    await fs.promises.mkdir(path.dirname(CLICKUP_CACHE), { recursive: true });
}

function fetchTasks() {
    const url = `https://api.clickup.com/api/v2/list/${LIST_ID}/task?archived=false`;
    const result = execSync(`curl -s -H "Authorization: ${TOKEN}" "${url}"`, {
        cwd: PROJECT_ROOT,
        encoding: 'utf8',
    });
    return JSON.parse(result);
}

function normalizeTasks(apiResponse) {
    return (apiResponse?.tasks ?? []).map((task) => ({
        id: task.id,
        name: task.name,
        status: task.status?.status,
        priority: task.priority?.priority ?? task.priority?.color ?? 'normal',
        assignees: (task.assignees || []).map((user) => user.username || user.email || user.id),
        due_date: task.due_date ? new Date(Number(task.due_date)).toISOString() : null,
        blocking: Boolean(task?.blocked_by?.length),
        tags: (task.tags || []).map((tag) => tag.name || tag),
        custom_fields: (task.custom_fields || []).reduce((acc, field) => {
            acc[field.name || field.id] = field.value;
            return acc;
        }, {}),
        updated_at: task.date_updated ? new Date(Number(task.date_updated)).toISOString() : new Date().toISOString(),
    }));
}

async function writeTasks(tasks) {
    await fs.promises.writeFile(CLICKUP_CACHE, JSON.stringify(tasks, null, 2));
    console.log(`💾 Tasks sincronizadas em ${path.relative(PROJECT_ROOT, CLICKUP_CACHE)}`);
}

function runImportScript() {
    execSync(`node ${IMPORT_SCRIPT}`, {
        cwd: PROJECT_ROOT,
        stdio: 'inherit',
    });
}

async function main() {
    await ensureDirs();
    const apiResponse = fetchTasks();
    const tasks = normalizeTasks(apiResponse);

    if (!tasks.length) {
        console.log('Nenhuma task retornada pelo ClickUp.');
        return;
    }

    await writeTasks(tasks);
    runImportScript();
}

main().catch((error) => {
    console.error('Erro ao sincronizar ClickUp:', error.message);
    process.exit(1);
});
