#!/usr/bin/env node

/**
 * Sincroniza o active-state.json com o template padrão, preservando campos existentes.
 *
 * - Lê o template `tech-profile.json`.
 * - Se o active-state tiver novas chaves, mantém.
 * - Se o template tiver chaves ausentes, injeta.
 * - Opcionalmente normaliza ordenação das chaves (para facilitar diff).
 *
 * Uso sugerido:
 *   npm run ai:active-state:sync
 */

import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = resolve(__dirname, '../../../..');
const activeStatePath = resolve(root, 'data/analysis/active-state.json');
const templatePath = resolve(root, 'ai-modules/___analysis/templates/tech-profile.json');

function readJson(path) {
    return JSON.parse(readFileSync(path, 'utf-8'));
}

function writeJson(path, data) {
    writeFileSync(path, JSON.stringify(data, null, 2) + '\n');
}

function deepMerge(template, current) {
    if (Array.isArray(template)) {
        return Array.isArray(current) ? current : template;
    }

    if (typeof template === 'object' && template !== null) {
        const result = { ...template };
        for (const key of Object.keys(current ?? {})) {
            if (template[key] === undefined) {
                result[key] = current[key];
            } else {
                result[key] = deepMerge(template[key], current[key]);
            }
        }
        return result;
    }

    return current === undefined ? template : current;
}

try {
    const template = readJson(templatePath);
    const current = readJson(activeStatePath);
    const merged = deepMerge(template, current);
    writeJson(activeStatePath, merged);
    console.log('✅ active-state.json sincronizado com o template.');
} catch (error) {
    console.error('❌ Falha ao sincronizar active-state.json:', error.message);
    process.exit(1);
}
