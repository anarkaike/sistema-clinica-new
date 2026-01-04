#!/usr/bin/env node

/**
 * Script utilitário para garantir que `.ai-doc/data/analysis/active-state.json`
 * exista antes da execução de scanners.
 *
 * - Se o arquivo existir: valida se é um JSON parseável.
 * - Se não existir: copia o template `templates/tech-profile.json` e avisa no stdout.
 */

import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = resolve(__dirname, '../../../..');
const activeStatePath = resolve(root, 'data/analysis/active-state.json');
const templatePath = resolve(root, 'ai-modules/___analysis/templates/tech-profile.json');

function ensureDirectoryExistence(filePath) {
    const dir = dirname(filePath);
    mkdirSync(dir, { recursive: true });
}

function fileExists(path) {
    try {
        readFileSync(path);
        return true;
    } catch {
        return false;
    }
}

function validateJson(path) {
    try {
        JSON.parse(readFileSync(path, 'utf-8'));
        return true;
    } catch (error) {
        console.error(`❌ active-state.json inválido (${path}):`, error.message);
        return false;
    }
}

function bootstrapActiveState() {
    ensureDirectoryExistence(activeStatePath);
    const templateContent = readFileSync(templatePath, 'utf-8');
    writeFileSync(activeStatePath, templateContent);
    console.log('✅ active-state.json criado a partir do template tech-profile.json.');
}

if (!fileExists(activeStatePath)) {
    bootstrapActiveState();
    process.exit(0);
}

if (validateJson(activeStatePath)) {
    console.log('✅ active-state.json já existente e válido.');
    process.exit(0);
}

console.log('⚠️ Substituindo active-state.json inválido pelo template.');
bootstrapActiveState();
