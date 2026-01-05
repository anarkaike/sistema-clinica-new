#!/usr/bin/env node
/**
 * Processa o próximo item da queue:
 * 1) Prioriza a playlist (queue.md), marcando o primeiro checklist pendente.
 * 2) Caso vazio, move o primeiro arquivo de inbox/ para archive/.
 */

const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '../../../..');
const { resolveQueuePaths } = require('../_core/utils/scheduler.cjs');

const { queueDir, queueInboxDir: inboxDir, queueArchiveDir: archiveDir, queuePlaylistPath: queueMd } =
    resolveQueuePaths(root);
const timestamp = new Date().toISOString();

function ensureDirs() {
    [queueDir, inboxDir, archiveDir].forEach(dir => {
        if (!fs.existsSync(dir)) {
            fs.mkdirSync(dir, { recursive: true });
        }
    });
}

function processPlaylist() {
    if (!fs.existsSync(queueMd)) return false;
    const lines = fs.readFileSync(queueMd, 'utf-8').split('\n');
    const index = lines.findIndex(line => line.trim().startsWith('- [ ]'));
    if (index === -1) return false;

    const line = lines[index].trim();
    const updated = line.replace('- [ ]', '- [x]');
    lines[index] = `${updated} (processed ${timestamp})`;
    fs.writeFileSync(queueMd, lines.join('\n'));

    console.log(`✅ Playlist item processado: ${line}`);
    console.log('Lembrete: execute a task vinculada antes de marcar como concluída definitivamente.');
    return true;
}

function processInbox() {
    if (!fs.existsSync(inboxDir)) return false;
    const files = fs.readdirSync(inboxDir).filter(f => f.endsWith('.md')).sort();
    if (files.length === 0) return false;

    const file = files[0];
    const src = path.join(inboxDir, file);
    const destName = `${timestamp.slice(0, 10)}--${file}`;
    const dest = path.join(archiveDir, destName);
    fs.renameSync(src, dest);

    console.log(`✅ Arquivo ${file} movido para archive (${destName}). Leia o conteúdo e registre o resultado na task referenciada.`);
    return true;
}

ensureDirs();

if (processPlaylist()) {
    process.exit(0);
}

if (processInbox()) {
    process.exit(0);
}

console.log('ℹ️ Não há itens pendentes na queue.');
