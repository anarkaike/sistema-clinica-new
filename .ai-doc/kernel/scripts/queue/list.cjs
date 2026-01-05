#!/usr/bin/env node
/**
 * Lista itens pendentes da queue (playlist + arquivos no inbox).
 */

const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '../../../..');
const { resolveQueuePaths } = require('../_core/utils/scheduler.cjs');

const { queueDir, queueInboxDir: inboxDir, queuePlaylistPath: queueMd } = resolveQueuePaths(root);

if (!fs.existsSync(queueDir)) {
    console.error(`❌ Diretório ${path.relative(root, queueDir)} não encontrado.`);
    process.exit(1);
}

console.log('📋 Queue status');

// Playlist
if (fs.existsSync(queueMd)) {
    const content = fs.readFileSync(queueMd, 'utf-8');
    const pending = content.split('\n').filter(line => line.trim().startsWith('- [ ]'));
    console.log(`- Playlist (queue.md): ${pending.length} itens pendentes`);
    pending.slice(0, 5).forEach(line => console.log(`  • ${line.trim()}`));
} else {
    console.log('- Playlist (queue.md): não encontrado');
}

// Inbox files
if (fs.existsSync(inboxDir)) {
    const files = fs.readdirSync(inboxDir).filter(f => f.endsWith('.md'));
    console.log(`- Inbox/: ${files.length} arquivos pendentes`);
    files.slice(0, 5).forEach(file => console.log(`  • ${file}`));
} else {
    console.log('- Inbox/: diretório inexistente');
}
