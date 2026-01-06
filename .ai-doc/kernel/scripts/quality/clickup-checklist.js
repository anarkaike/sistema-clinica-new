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
    if (data.schema_version) {
        lines.push(`Schema: ${data.schema_version}`);
    }
    if (data.bundle) {
        lines.push(`Bundle: **${data.bundle.label} (${data.bundle.slug})**`);
        if (data.bundle.description) {
            lines.push(`> ${data.bundle.description}`);
        }
        if (Array.isArray(data.bundle.sensors) && data.bundle.sensors.length) {
            lines.push('');
            lines.push('### Sensores do bundle');
            data.bundle.sensors.forEach((cmd) => lines.push(`- ${cmd}`));
        }
    }
    lines.push('');
    (data.types || []).forEach((type) => {
        lines.push(`## ${type.label} (${type.slug})`);
        if (type.description) {
            lines.push(`> ${type.description}`);
        }
        const metaRows = [];
        if (type.scopes?.length) {
            metaRows.push(`Escopos: ${type.scopes.join(', ')}`);
        }
        if (type.modules?.length) {
            metaRows.push(`Módulos: ${type.modules.join(', ')}`);
        }
        if (type.ciPipelines?.length) {
            metaRows.push(`CI: ${type.ciPipelines.join(', ')}`);
        }
        if (type.telemetry?.reports?.length) {
            metaRows.push(`Telemetria: ${type.telemetry.reports.join(', ')}`);
        }
        if (metaRows.length) {
            lines.push('');
            metaRows.forEach((row) => lines.push(`- ${row}`));
        }
        if (type.defaultBundle) {
            lines.push(`- Bundle padrão: ${type.defaultBundle}`);
        }
        if (type.bundles?.length) {
            lines.push(`- Bundles disponíveis: ${type.bundles.join(', ')}`);
        }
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
