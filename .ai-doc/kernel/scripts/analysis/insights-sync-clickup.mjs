#!/usr/bin/env node

/**
 * Sincroniza tasks do ClickUp para `.ai-doc/data/clickup/tasks.json`
 * e converte em eventos de insights.
 */

import { execSync } from 'child_process';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { getClickupToken, getProjectRoot, resolveListId } from '../lib/clickup-config.mjs';

const SCRIPT_DIR = path.dirname(fileURLToPath(import.meta.url));
const PROJECT_ROOT = getProjectRoot();
const AI_DOC_ROOT = path.join(PROJECT_ROOT, '.ai-doc');
const CLICKUP_CACHE = path.join(AI_DOC_ROOT, 'data', 'clickup', 'tasks.json');
const IMPORT_SCRIPT = path.join(SCRIPT_DIR, 'insights-import-clickup.mjs');

async function ensureDirs() {
    await fs.promises.mkdir(path.dirname(CLICKUP_CACHE), { recursive: true });
}

function fetchTasks(listId, token) {
    const url = `https://api.clickup.com/api/v2/list/${listId}/task?archived=false`;
    const result = execSync(`curl -s -H "Authorization: ${token}" "${url}"`, {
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
    const token = getClickupToken();
    if (!token) {
        console.error('Defina CLICKUP_API_TOKEN ou CLICKUP_TOKEN para sincronizar tasks.');
        process.exit(1);
    }

    const listId = await resolveListId({ token });

    await ensureDirs();
    const apiResponse = fetchTasks(listId, token);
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
