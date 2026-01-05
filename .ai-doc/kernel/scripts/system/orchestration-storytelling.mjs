#!/usr/bin/env node

import fs from 'node:fs/promises';
import path from 'node:path';

const PROJECT_ROOT = process.cwd();
const DEFAULT_DASHBOARD = '.ai-doc/data/orchestration/dashboard.md';
const DEFAULT_TASK = '.ai-doc/data/tasks/AI-ORIONZEN--TASK-20260105--orquestracao-coracoes.md';

async function main() {
    const args = parseArgs(process.argv.slice(2));
    const dashboardPath = resolvePath(args.dashboard ?? DEFAULT_DASHBOARD);
    const taskPath = resolvePath(args.task ?? DEFAULT_TASK);

    const dashboard = await readFile(dashboardPath);
    const updatedAt = extractFrontMatterField(dashboard, 'updated_at') ?? new Date().toISOString();
    const summary = extractSection(dashboard, '1) Resumo Geral');
    const alerts = extractSection(dashboard, '3) Alertas & Pendências');

    const summaryLines = normalizeBullets(summary);
    const alertLines = normalizeAlerts(alerts);

    const headerDate = formatHumanDate(updatedAt);
    const block = [
        `## Batimento Diário — ${headerDate}`,
        ...summaryLines,
        '',
        '**Alertas & Pendências:**',
        ...(alertLines.length ? alertLines : ['- Sem alertas registrados.']),
        '',
    ].join('\n');

    await fs.appendFile(taskPath, `\n${block}`);
    console.log(`📝 Storytelling registrado em ${path.relative(PROJECT_ROOT, taskPath)}`);
}

function parseArgs(argv) {
    const opts = {};
    argv.forEach((arg) => {
        if (!arg.startsWith('--')) return;
        const [key, value] = arg.slice(2).split('=');
        opts[key] = value ?? true;
    });
    return opts;
}

function resolvePath(p) {
    return path.isAbsolute(p) ? p : path.join(PROJECT_ROOT, p);
}

async function readFile(filePath) {
    try {
        return await fs.readFile(filePath, 'utf-8');
    } catch (error) {
        throw new Error(`Não foi possível ler ${filePath}: ${error.message}`);
    }
}

function extractFrontMatterField(content, field) {
    const regex = new RegExp(`${field}:\\s*(.+)`);
    const match = regex.exec(content);
    return match ? match[1].trim() : null;
}

function extractSection(content, title) {
    const safeTitle = title.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const regex = new RegExp(`## ${safeTitle}[\\s\\S]*?(?=\\n## |$)`);
    const match = regex.exec(content);
    return match ? match[0] : '';
}

function normalizeBullets(sectionText) {
    return sectionText
        .split('\n')
        .filter((line) => line.trim().startsWith('-'))
        .map((line) => line.trim());
}

function normalizeAlerts(sectionText) {
    return sectionText
        .split('\n')
        .filter((line) => line.trim().match(/^(\d+\.|-)/))
        .map((line) => line.replace(/^\d+\.\s*/, '- ').trim());
}

function formatHumanDate(isoString) {
    const date = new Date(isoString);
    if (Number.isNaN(date.getTime())) {
        return isoString;
    }
    return date.toISOString().split('T')[0];
}

await main().catch((error) => {
    console.error(`⚠️ Falha ao registrar storytelling: ${error.message}`);
    process.exit(1);
});
