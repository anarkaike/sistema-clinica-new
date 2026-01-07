#!/usr/bin/env node

import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { addComment, attachFile } from '../lib/clickup-client.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PROJECT_ROOT = path.resolve(__dirname, '../../../..');
const AI_DOC_ROOT = path.join(PROJECT_ROOT, '.ai-doc');

function parseArgs() {
    const options = {
        task: null,
        attachments: [],
    };

    process.argv.slice(2).forEach((arg) => {
        if (arg.startsWith('--task=')) {
            options.task = arg.split('=')[1];
            return;
        }
        if (arg.startsWith('--attachments=')) {
            const list = arg.split('=')[1];
            options.attachments = list
                .split(',')
                .map((item) => item.trim())
                .filter(Boolean);
        }
    });

    if (!options.task) {
        console.error('❌ Informe a task do ClickUp com --task=<ID>');
        process.exit(1);
    }

    return options;
}

function generateChecklist() {
    const scriptPath = path.join(__dirname, 'clickup-checklist.js');
    const result = spawnSync('node', [scriptPath], {
        cwd: PROJECT_ROOT,
        encoding: 'utf-8',
    });

    if (result.status !== 0) {
        console.error(result.stdout);
        console.error(result.stderr);
        throw new Error('Falha ao gerar checklist de sensores.');
    }

    return result.stdout.trim();
}

function resolveAttachmentPaths(items = []) {
    return items
        .map((item) => {
            if (!item) return null;
            const absolute = path.isAbsolute(item) ? item : path.join(PROJECT_ROOT, item);
            if (!fs.existsSync(absolute)) {
                console.warn(`⚠️ Arquivo não encontrado para upload: ${absolute}`);
                return null;
            }
            return absolute;
        })
        .filter(Boolean);
}

async function publish(taskId, attachments = []) {
    const checklist = generateChecklist();
    await addComment({ taskId, text: checklist });
    console.log(`📝 Checklist publicado no ClickUp (task ${taskId}).`);

    const files = resolveAttachmentPaths(attachments);
    for (const filePath of files) {
        const fileName = path.basename(filePath);
        try {
            await attachFile({
                taskId,
                fileName,
                filePath,
            });
            console.log(`📎 Anexo enviado: ${fileName}`);
        } catch (error) {
            console.warn(`⚠️ Falha ao anexar ${fileName}: ${error.message}`);
        }
    }
}

async function main() {
    const { task, attachments } = parseArgs();
    await publish(task, attachments);
}

main().catch((error) => {
    console.error('Erro ao publicar checklist:', error.message);
    process.exit(1);
});
