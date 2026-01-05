#!/usr/bin/env node

/**
 * Cria (ou simula) um alerta no ClickUp usando as informações de `insights.json`.
 *
 * Uso:
 *   npm run ai:insights:clickup -- --list-id <LIST_ID> [--token <TOKEN>] [--dry-run]
 *
 * Variáveis de ambiente suportadas:
 *   - CLICKUP_TOKEN
 *   - CLICKUP_ALERT_LIST
 */

import { promises as fs } from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const AI_DOC_ROOT = path.resolve(__dirname, '..', '..', '..');
const PROJECT_ROOT = path.resolve(AI_DOC_ROOT, '..');
const INSIGHTS_FILE = path.join(AI_DOC_ROOT, 'data', 'analysis', 'insights', 'insights.json');

const SEVERITY_WEIGHT = {
    info: 1,
    low: 2,
    medium: 3,
    high: 4,
    critical: 5
};

function parseFlags(args) {
    return args.reduce((acc, arg) => {
        if (!arg.startsWith('--')) return acc;
        const [key, value] = arg.replace(/^--/, '').split('=');
        acc[key] = value ?? true;
        return acc;
    }, {});
}

async function loadInsights() {
    const raw = await fs.readFile(INSIGHTS_FILE, 'utf-8');
    return JSON.parse(raw);
}

function buildDescription(data) {
    const lines = [];
    lines.push(`**Overall Risk:** \`${data.overall_risk ?? 'unknown'}\``);
    lines.push('');
    lines.push('### ⚠️ Alertas recentes');
    if (!data.alerts?.length) {
        lines.push('- Sem alertas críticos.');
    } else {
        data.alerts.forEach((alert) => {
            lines.push(
                `- **${alert.severity.toUpperCase()}** | ${alert.source} → ${alert.message} _( ${alert.timestamp} )_`
            );
        });
    }
    lines.push('');
    lines.push('### ✅ Recomendações');
    if (!data.recommended_actions?.length) {
        lines.push('- Nenhuma recomendação registrada.');
    } else {
        data.recommended_actions.forEach((action, idx) => {
            lines.push(`${idx + 1}. ${action}`);
        });
    }
    lines.push('');
    lines.push(`*Fonte: \`${path.relative(PROJECT_ROOT, INSIGHTS_FILE)}\`*`);

    return lines.join('\n');
}

async function createClickUpTask({ token, listId, payload }) {
    const endpoint = `https://api.clickup.com/api/v2/list/${listId}/task`;
    const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
            Authorization: token,
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
    });

    if (!response.ok) {
        const errorBody = await response.text();
        throw new Error(`ClickUp API respondeu ${response.status}: ${errorBody}`);
    }

    return response.json();
}

function shouldTrigger(data, minSeverity) {
    const minWeight = SEVERITY_WEIGHT[minSeverity] ?? SEVERITY_WEIGHT.high;
    const overallWeight = SEVERITY_WEIGHT[data.overall_risk] ?? 0;
    if (overallWeight >= minWeight) return true;
    const hasSevereAlert = (data.alerts ?? []).some(
        (alert) => (SEVERITY_WEIGHT[alert.severity] ?? 0) >= minWeight
    );
    return hasSevereAlert;
}

async function main() {
    if (!globalThis.fetch) {
        throw new Error('Node >= 18 com fetch global é necessário para chamar a API do ClickUp.');
    }

    const flags = parseFlags(process.argv.slice(2));
    const dryRun = Boolean(flags['dry-run']);
    const minSeverity = (flags['min-severity'] ?? 'high').toLowerCase();

    const listId = flags['list-id'] || process.env.CLICKUP_ALERT_LIST || '';
    const token = flags.token || process.env.CLICKUP_TOKEN || '';

    const insights = await loadInsights();

    if (!shouldTrigger(insights, minSeverity)) {
        console.log('ℹ️ Nenhum alerta acima do limiar configurado. Nada será criado.');
        return;
    }

    const taskPayload = {
        name: flags['task-name'] || `⚠️ Insights Alert ${new Date().toISOString().slice(0, 10)}`,
        description: buildDescription(insights),
        status: flags.status || 'to do',
        priority: 1,
        tags: ['ai-insights', 'auto-alert'],
        assignees: flags.assignee ? [flags.assignee] : undefined
    };

    if (dryRun || !listId || !token) {
        console.log('🔎 Dry-run / credenciais ausentes. Payload gerado:');
        console.log(JSON.stringify({ listId: listId || '(não definido)', taskPayload }, null, 2));
        if (!listId) console.warn('⚠️ CLICKUP_ALERT_LIST (ou --list-id) não definido.');
        if (!token) console.warn('⚠️ CLICKUP_TOKEN (ou --token) não definido.');
        return;
    }

    console.log('🚀 Criando task de alerta no ClickUp...');
    const result = await createClickUpTask({ token, listId, payload: taskPayload });
    console.log(`✅ Task criada: ${result?.id || 'sem id retornado'}`);
    if (result?.url) {
        console.log(`🔗 ${result.url}`);
    }
}

main().catch((error) => {
    console.error('Erro ao criar alerta no ClickUp:', error.message);
    process.exit(1);
});
