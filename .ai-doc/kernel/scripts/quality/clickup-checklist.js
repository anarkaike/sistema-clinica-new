#!/usr/bin/env node

import fs from 'node:fs';
import path from 'node:path';
import process from 'node:process';

const root = process.cwd();
const lastSensorsPath = path.join(root, '.ai-doc/data/quality/last-sensors.json');

function loadLastSensors() {
    if (!fs.existsSync(lastSensorsPath)) {
        throw new Error(`Arquivo ${lastSensorsPath} não encontrado. Execute ai:sensors antes.`);
    }
    return JSON.parse(fs.readFileSync(lastSensorsPath, 'utf-8'));
}

function buildChecklist(data) {
    const lines = [];
    lines.push(`# Checklist de Sensores — ${data.generated_at}`);
    if (data.bundle) {
        lines.push(`Bundle: **${data.bundle.label} (${data.bundle.slug})**`);
    }
    lines.push('');
    (data.types || []).forEach((type) => {
        lines.push(`## ${type.label} (${type.slug})`);
        lines.push('');
        lines.push('### Obrigatórios');
        (type.required || []).forEach((cmd) => {
            const executed = (data.executed || []).includes(cmd);
            lines.push(`${executed ? '✅' : '☐'} ${cmd}`);
        });
        if (!(type.required || []).length) {
            lines.push('☐ (nenhum)');
        }
        lines.push('');
        lines.push('### Recomendados');
        (type.recommended || []).forEach((cmd) => {
            const executed = (data.executed || []).includes(cmd);
            lines.push(`${executed ? '✅' : '☐'} ${cmd}`);
        });
        if (!(type.recommended || []).length) {
            lines.push('☐ (nenhum)');
        }
        lines.push('');
    });
    lines.push(`Fonte: gerado por ai:sensors (modo ${data.source || 'manual'})`);
    return lines.join('\n');
}

function main() {
    const data = loadLastSensors();
    const checklist = buildChecklist(data);
    console.log(checklist);
}

try {
    main();
} catch (error) {
    console.error(`❌ ${error.message}`);
    process.exit(1);
}
