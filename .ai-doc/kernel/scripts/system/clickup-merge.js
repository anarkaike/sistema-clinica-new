#!/usr/bin/env node

import fs from 'fs';
import path from 'path';
import process from 'process';
import readline from 'readline';
import { fileURLToPath } from 'url';
import { createBackup, ensureDirectory } from '../_core/utils/file-manager.js';

const API_BASE = 'https://api.clickup.com/api/v2';
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, '../../..');

main().catch((error) => {
    console.error('❌ Erro ao executar ai:clickup-merge:', error.message);
    process.exit(1);
});

async function main() {
    const { mode, options } = parseArgs(process.argv.slice(2));
    const taskPath = resolveTaskPath(options.task);

    if (!taskPath) {
        throw new Error('Informe `--task caminho/do/arquivo.md`');
    }

    const fileContent = fs.readFileSync(taskPath, 'utf8');
    const { frontmatter, body } = parseFrontmatter(fileContent);
    const clickupId = options.clickup || frontmatter.clickup_id || frontmatter.clickupId;

    if (!clickupId) {
        throw new Error('Task sem `clickup_id` no frontmatter. Informe com `--clickup ID`.');
    }

    const token = process.env.CLICKUP_API_TOKEN || process.env.CLICKUP_TOKEN;
    if (!token) {
        throw new Error('Defina CLICKUP_API_TOKEN ou CLICKUP_TOKEN no ambiente.');
    }

    if (mode === 'scan') {
        await handleScan({ clickupId, token, taskPath, body });
        return;
    }

    if (mode === 'diff') {
        await handleDiff({
            taskPath,
            body,
            clickupId,
            token,
            identity: options.identity || frontmatter.identity || frontmatter.owner || 'IA-Desconhecida',
            dev: options.dev || options.developer || frontmatter.dev || 'Humano-Desconhecido',
        });
        return;
    }

    if (mode === 'apply') {
        if (!options.decision) {
            throw new Error('Use `--decision <1|2|3|interactive>` ao aplicar.');
        }
        await handleApply({
            taskPath,
            fileContent,
            frontmatter,
            clickupId,
            token,
            decision: options.decision,
            identity: options.identity || frontmatter.identity || 'IA-Desconhecida',
            dev: options.dev || options.developer || frontmatter.dev || 'Humano-Desconhecido',
        });
        return;
    }

    throw new Error(`Modo desconhecido: ${mode}`);
}

function parseArgs(argv) {
    const options = {};
    let mode = 'scan';
    const normalized = [...argv];

    if (normalized[0] && !normalized[0].startsWith('--')) {
        mode = normalized.shift();
    }

    while (normalized.length) {
        const current = normalized.shift();
        if (!current.startsWith('--')) continue;
        const [rawKey, rawValue] = current.replace(/^--/, '').split('=');
        const key = toCamelCase(rawKey);

        if (rawValue !== undefined) {
            options[key] = rawValue;
            continue;
        }

        if (normalized[0] && !normalized[0].startsWith('--')) {
            options[key] = normalized.shift();
        } else {
            options[key] = true;
        }
    }

    return { mode, options };
}

function toCamelCase(value) {
    return value.replace(/-([a-z])/g, (_, char) => char.toUpperCase());
}

function resolveTaskPath(relPath) {
    if (!relPath) return null;
    const abs = path.isAbsolute(relPath) ? relPath : path.join(projectRoot, relPath);
    if (!fs.existsSync(abs)) {
        throw new Error(`Arquivo não encontrado: ${abs}`);
    }
    return abs;
}

async function handleScan({ clickupId, token, taskPath, body }) {
    const remote = await fetchClickupTask(clickupId, token);
    const remoteDescription = remote?.description || '';
    const stats = diffStats(body, remoteDescription);

    console.log('📊 Scan realizado:');
    console.log(`- Arquivo local: ${path.relative(projectRoot, taskPath)}`);
    console.log(`- ClickUp task: ${clickupId}`);
    console.log(`- Parágrafos locais: ${stats.localCount}`);
    console.log(`- Parágrafos remotos: ${stats.remoteCount}`);
    console.log(`- Divergências detectadas: ${stats.conflicts}`);
}

async function handleDiff({ taskPath, body, clickupId, token, identity, dev }) {
    const remote = await fetchClickupTask(clickupId, token);
    const remoteDescription = remote?.description || '';
    const block = generateDiffBlock({
        local: body,
        remote: remoteDescription,
        identity,
        dev,
    });

    const nextContent = `${body.trim()}\n\n${block}\n`;
    const contentWithFrontmatter = injectBack(taskPath, nextContent);
    fs.writeFileSync(taskPath, contentWithFrontmatter, 'utf8');
    console.log('📝 Bloco `# DIFF / # RESPOSTA` adicionado ao arquivo.');
}

async function handleApply({ taskPath, fileContent, frontmatter, clickupId, token, decision, identity, dev }) {
    const remote = await fetchClickupTask(clickupId, token);
    const remoteDescription = remote?.description || '';
    const { body } = parseFrontmatter(fileContent);

    createBackup(taskPath);

    const finalBody = resolveDecision({
        local: body,
        remote: remoteDescription,
        decision,
        identity,
        dev,
    });

    const finalContent = stringifyFrontmatter(frontmatter, finalBody);
    fs.writeFileSync(taskPath, finalContent, 'utf8');
    console.log('✏️ Task local atualizada.');

    await updateClickupDescription(clickupId, token, finalBody);
    console.log('☁️ Descrição do ClickUp sincronizada.');

    const diffBlock = generateDiffBlock({
        local: body,
        remote: remoteDescription,
        identity,
        dev,
    });
    await commentOnClickup(clickupId, token, `Merge executado via CLI:\n\`\`\`\n${stripCodeFence(diffBlock)}\n\`\`\``);
    appendMergeLog(taskPath, {
        clickupId,
        decision,
        identity,
        dev,
    });
    console.log('🧾 MERGE-LOG.md atualizado.');
}

function parseFrontmatter(content) {
    if (!content.startsWith('---\n')) {
        return { frontmatter: {}, body: content };
    }

    const end = content.indexOf('\n---', 4);
    if (end === -1) {
        return { frontmatter: {}, body: content };
    }

    const raw = content.slice(4, end).trim();
    const body = content.slice(end + 4).trimStart();
    const frontmatter = {};

    raw.split('\n').forEach((line) => {
        const [key, ...rest] = line.split(':');
        if (!key || !rest.length) return;
        frontmatter[key.trim()] = rest.join(':').trim().replace(/^"|"$|^'|'$/g, '');
    });

    return { frontmatter, body };
}

function stringifyFrontmatter(frontmatter, body) {
    if (!frontmatter || Object.keys(frontmatter).length === 0) {
        return body.trim() + '\n';
    }

    const lines = Object.entries(frontmatter).map(([key, value]) => `${key}: ${value}`);
    return `---\n${lines.join('\n')}\n---\n\n${body.trim()}\n`;
}

async function fetchClickupTask(id, token) {
    const response = await fetch(`${API_BASE}/task/${id}`, {
        headers: {
            Authorization: token,
        },
    });

    if (!response.ok) {
        throw new Error(`Falha ao consultar task ${id} no ClickUp (${response.status})`);
    }

    return response.json();
}

function diffStats(local, remote) {
    const localParagraphs = splitParagraphs(local);
    const remoteParagraphs = splitParagraphs(remote);
    const conflicts = calculateConflicts(localParagraphs, remoteParagraphs).length;
    return {
        localCount: localParagraphs.length,
        remoteCount: remoteParagraphs.length,
        conflicts,
    };
}

function generateDiffBlock({ local, remote, identity, dev }) {
    const localParagraphs = splitParagraphs(local);
    const remoteParagraphs = splitParagraphs(remote);
    const conflicts = calculateConflicts(localParagraphs, remoteParagraphs);

    if (!conflicts.length) {
        return '> Nenhum conflito detectado entre `.ai-doc` e ClickUp.';
    }

    const diffLines = [];
    diffLines.push('```diff');
    diffLines.push('# DIFF');

    conflicts.forEach((conflict, index) => {
        diffLines.push(`${conflict.localIndex + 1} | "${conflict.local || '<vazio>'}"`);
        diffLines.push('');
        diffLines.push(`     ${identity} (${dev}) escreveu:`);
        diffLines.push(`${conflict.localIndex + 1} | "${conflict.local || '<vazio>'}"`);
        diffLines.push('');
        diffLines.push('ClickUp sobrescreveu com:');
        diffLines.push(`${conflict.remoteIndex + 1} | "${conflict.remote || '<vazio>'}"`);
        diffLines.push('');
    });

    diffLines.push('# RESPOSTA');
    diffLines.push('1) Ambos corretos');
    diffLines.push('2) Meu que vale');
    diffLines.push('3) Dele que vale');
    diffLines.push('4) Me pergunte cada trecho com conflito de forma interativa');
    diffLines.push('```');

    return diffLines.join('\n');
}

function splitParagraphs(content) {
    return content
        .split(/\n{2,}/)
        .map((block) => block.trim())
        .filter(Boolean);
}

function calculateConflicts(localParagraphs, remoteParagraphs) {
    const max = Math.max(localParagraphs.length, remoteParagraphs.length);
    const conflicts = [];

    for (let i = 0; i < max; i++) {
        const localValue = localParagraphs[i] || '';
        const remoteValue = remoteParagraphs[i] || '';
        if (normalizeText(localValue) === normalizeText(remoteValue)) continue;
        conflicts.push({
            localIndex: i,
            remoteIndex: i,
            local: localValue,
            remote: remoteValue,
        });
    }

    return conflicts;
}

function normalizeText(value) {
    return value.replace(/\s+/g, ' ').trim();
}

function injectBack(taskPath, body) {
    const content = fs.readFileSync(taskPath, 'utf8');
    const { frontmatter } = parseFrontmatter(content);
    return stringifyFrontmatter(frontmatter, body);
}

function resolveDecision({ local, remote, decision }) {
    if (decision === '1' || decision === 'both') {
        const combined = new Set();
        splitParagraphs(local).forEach((p) => combined.add(p));
        splitParagraphs(remote).forEach((p) => combined.add(p));
        return Array.from(combined).join('\n\n');
    }

    if (decision === '2' || decision === 'local') {
        return local;
    }

    if (decision === '3' || decision === 'remote') {
        return remote;
    }

    if (decision === '4' || decision === 'interactive') {
        return interactiveMerge(local, remote);
    }

    throw new Error(`Decisão desconhecida: ${decision}`);
}

function interactiveMerge(local, remote) {
    const localParagraphs = splitParagraphs(local);
    const remoteParagraphs = splitParagraphs(remote);
    const conflicts = calculateConflicts(localParagraphs, remoteParagraphs);
    const rl = readline.createInterface({
        input: process.stdin,
        output: process.stdout,
    });

    return new Promise((resolve) => {
        let index = 0;
        const result = [...localParagraphs];

        const ask = () => {
            if (index >= conflicts.length) {
                rl.close();
                resolve(result.join('\n\n'));
                return;
            }

            const conflict = conflicts[index];
            rl.question(
                `Conflito ${index + 1}/${conflicts.length}\nLocal: "${conflict.local}"\nRemoto: "${conflict.remote}"\nEscolha [local|remoto|ambos]: `,
                (answer) => {
                    const choice = answer.trim().toLowerCase();
                    if (choice === 'remoto') {
                        result[conflict.localIndex] = conflict.remote;
                    } else if (choice === 'ambos') {
                        result[conflict.localIndex] = `${conflict.local}\n\n${conflict.remote}`;
                    }
                    index += 1;
                    ask();
                }
            );
        };

        ask();
    });
}

async function updateClickupDescription(id, token, description) {
    const response = await fetch(`${API_BASE}/task/${id}`, {
        method: 'PUT',
        headers: {
            Authorization: token,
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ description }),
    });

    if (!response.ok) {
        throw new Error(`Falha ao atualizar descrição no ClickUp (${response.status})`);
    }
}

async function commentOnClickup(id, token, text) {
    const response = await fetch(`${API_BASE}/task/${id}/comment`, {
        method: 'POST',
        headers: {
            Authorization: token,
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ comment_text: text, notify_all: false }),
    });

    if (!response.ok) {
        throw new Error(`Falha ao comentar no ClickUp (${response.status})`);
    }
}

function stripCodeFence(block) {
    return block.replace(/```diff|```/g, '').trim();
}

function appendMergeLog(taskPath, { clickupId, decision, identity, dev }) {
    const logPath = path.join(path.dirname(taskPath), 'MERGE-LOG.md');
    ensureDirectory(logPath);
    const now = new Date().toISOString();
    const record = `| ${now} | ${identity} | ${dev} | ${clickupId} | ${decision} |\n`;

    if (!fs.existsSync(logPath)) {
        const header = '| Data | Identidade | DEV | ClickUp ID | Decisão |\n| :--- | :--- | :--- | :--- | :--- |\n';
        fs.writeFileSync(logPath, header + record, 'utf8');
        return;
    }

    fs.appendFileSync(logPath, record, 'utf8');
}
