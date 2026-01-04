#!/usr/bin/env node
/**
 * Atualiza campos básicos do project-state.json (last_boot/last_updated)
 * garantindo que o arquivo exista e apontando para o SSoT correto.
 */

const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '../../../..');
const projectStatePath = path.join(root, '.ai-doc/data/memory/project-state.json');

if (!fs.existsSync(projectStatePath)) {
    console.error('❌ project-state.json não encontrado em .ai-doc/data/memory/');
    process.exit(1);
}

const state = JSON.parse(fs.readFileSync(projectStatePath, 'utf-8'));
const now = new Date();

state.last_boot = now.toISOString();
state.last_updated = now.toISOString().slice(0, 10);

fs.writeFileSync(projectStatePath, JSON.stringify(state, null, 2) + '\n');

console.log('✅ project-state sincronizado:');
console.log(`   last_boot    -> ${state.last_boot}`);
console.log(`   last_updated -> ${state.last_updated}`);
