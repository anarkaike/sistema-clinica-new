#!/usr/bin/env node

import path from 'node:path';
import process from 'node:process';
import { fileURLToPath } from 'node:url';
import { listTasks } from '../lib/clickup-client.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PROJECT_ROOT = path.resolve(__dirname, '../../../..');

function parseArgs() {
    const args = process.argv.slice(2);
    const options = {
        search: null,
        status: [],
        tag: [],
        limit: 20,
        listId: null,
    };

    args.forEach((arg) => {
        if (arg.startsWith('--search=')) {
            options.search = arg.split('=')[1].trim();
            return;
        }
        if (arg.startsWith('--status=')) {
            const value = arg.split('=')[1];
            options.status = value
                .split(',')
                .map((item) => item.trim().toLowerCase())
                .filter(Boolean);
            return;
        }
        if (arg.startsWith('--tag=')) {
            const value = arg.split('=')[1];
            options.tag = value
                .split(',')
                .map((item) => item.trim().toLowerCase())
                .filter(Boolean);
            return;
        }
        if (arg.startsWith('--limit=')) {
            const value = Number(arg.split('=')[1]);
            if (!Number.isNaN(value) && value > 0) {
                options.limit = value;
            }
            return;
        }
        if (arg.startsWith('--list=')) {
            options.listId = arg.split('=')[1].trim();
        }
    });

    return options;
}

function matchesFilters(task, { search, status, tag }) {
    if (search) {
        const term = search.toLowerCase();
        if (
            !task.name.toLowerCase().includes(term) &&
            !(task.description?.toLowerCase().includes(term) ?? false)
        ) {
            return false;
        }
    }
    if (status?.length && !status.includes((task.status?.status || '').toLowerCase())) {
        return false;
    }
    if (tag?.length) {
        const taskTags = (task.tags || []).map((item) =>
            (typeof item === 'string' ? item : item.name || '')
                .toLowerCase()
        );
        const hasTag = tag.some((item) => taskTags.includes(item));
        if (!hasTag) {
            return false;
        }
    }
    return true;
}

function formatTask(task) {
    const updated =
        task.date_updated && !Number.isNaN(Number(task.date_updated))
            ? new Date(Number(task.date_updated)).toISOString().replace('T', ' ').slice(0, 19)
            : '-';

    return {
        ID: task.id,
        Nome: task.name,
        Status: task.status?.status || '-',
        Prioridade: task.priority?.priority || '-',
        Atualizado: updated,
        URL: task.url || '-',
    };
}

async function main() {
    process.chdir(PROJECT_ROOT);
    const options = parseArgs();
    const tasks = await listTasks({ listId: options.listId });
    const filtered = tasks
        .filter((task) => matchesFilters(task, options))
        .slice(0, options.limit);

    if (!filtered.length) {
        console.log('Nenhuma task encontrada com os filtros fornecidos.');
        return;
    }

    console.table(filtered.map(formatTask));
}

main().catch((error) => {
    console.error('Erro ao listar tasks do ClickUp:', error.message);
    process.exit(1);
});
