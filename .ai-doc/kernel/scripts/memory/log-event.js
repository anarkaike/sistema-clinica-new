#!/usr/bin/env node
/**
 * Registra eventos no .ai-doc/data/memory/memory-log.md
 * Uso: node log-event.js "descrição breve"
 */

const fs = require('fs');
const path = require('path');

const message = process.argv.slice(2).join(' ');
if (!message) {
    console.error('❌ Informe uma descrição. Ex: node log-event.js "Atualização da sprint"');
    process.exit(1);
}

const root = path.resolve(__dirname, '../../../..');
const logPath = path.join(root, '.ai-doc/data/memory/memory-log.md');

if (!fs.existsSync(logPath)) {
    console.error('❌ memory-log.md não encontrado.');
    process.exit(1);
}

const date = new Date().toISOString().slice(0, 10);
const author = process.env.USER || 'AI Agent';
const line = `| ${date} | ${message} | ${author} |\n`;

fs.appendFileSync(logPath, line);
console.log(`📝 Evento registrado em memory-log.md: ${message}`);
