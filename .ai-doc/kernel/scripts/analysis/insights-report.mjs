#!/usr/bin/env node

/**
 * Gera um relatório em Markdown a partir de `.ai-doc/data/analysis/insights/insights.json`.
 */

import { promises as fs } from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const AI_DOC_ROOT = path.resolve(__dirname, '..', '..', '..');
const PROJECT_ROOT = path.resolve(AI_DOC_ROOT, '..');
const INSIGHTS_FILE = path.join(AI_DOC_ROOT, 'data', 'analysis', 'insights', 'insights.json');
const REPORT_FILE = path.join(AI_DOC_ROOT, 'data', 'analysis', 'insights', 'report.md');

async function loadInsights() {
    try {
        const raw = await fs.readFile(INSIGHTS_FILE, 'utf-8');
        return JSON.parse(raw);
    } catch (error) {
        if (error.code === 'ENOENT') {
            throw new Error('insights.json não encontrado. Execute `npm run ai:insights:watch` primeiro.');
        }
        throw error;
    }
}

function formatTotals(totals) {
    const lines = ['| Métrica | Valor |', '| :--- | ---: |'];
    lines.push(`| Eventos | ${totals.events ?? 0} |`);

    for (const [source, value] of Object.entries(totals.by_source ?? {})) {
        lines.push(`| ${source} | ${value} |`);
    }

    return lines.join('\n');
}

function formatSeverity(totals) {
    const entries = Object.entries(totals.by_severity ?? {});
    if (!entries.length) return '_sem dados_';
    return entries
        .map(([severity, count]) => `- **${severity}**: ${count}`)
        .join('\n');
}

function formatAlerts(alerts = []) {
    if (!alerts.length) {
        return '> ✅ Sem alertas críticos.';
    }

    return alerts
        .map(
            (alert) =>
                `- **${alert.severity.toUpperCase()}** | ${alert.source} → ${alert.message} _( ${alert.timestamp} )_`
        )
        .join('\n');
}

function formatRecommended(actions = []) {
    if (!actions.length) {
        return '> Sem recomendações pendentes.';
    }
    return actions.map((action, idx) => `${idx + 1}. ${action}`).join('\n');
}

function buildReport(data) {
    const lines = [];

    lines.push('# 📊 Radar de Insights');
    lines.push('');
    lines.push(`- **Gerado em:** ${new Date().toISOString()}`);
    lines.push(`- **Fonte original:** ${path.relative(PROJECT_ROOT, INSIGHTS_FILE)}`);
    lines.push(`- **Overall Risk:** \`${data.overall_risk ?? 'info'}\``);
    lines.push('');
    lines.push('## Totais');
    lines.push(formatTotals(data.totals ?? {}));
    lines.push('');
    lines.push('### Eventos por Severidade');
    lines.push(formatSeverity(data.totals ?? {}));
    lines.push('');
    lines.push('## Últimos eventos por fonte');

    const latest = data.latest_events ?? {};
    if (!Object.keys(latest).length) {
        lines.push('> Sem eventos recentes.');
    } else {
        for (const [source, event] of Object.entries(latest)) {
            lines.push(`- **${source}** → ${event.message} _( ${event.timestamp} )_`);
        }
    }

    lines.push('');
    lines.push('## Alertas');
    lines.push(formatAlerts(data.alerts));
    lines.push('');
    lines.push('## Ações Recomendadas');
    lines.push(formatRecommended(data.recommended_actions));

    return lines.join('\n');
}

async function writeReport(content) {
    await fs.writeFile(REPORT_FILE, content);
    console.log(`📝 Relatório gerado em ${path.relative(PROJECT_ROOT, REPORT_FILE)}`);
}

async function main() {
    const data = await loadInsights();
    const report = buildReport(data);
    await writeReport(report);
}

main().catch((error) => {
    console.error('Erro ao gerar relatório de insights:', error.message);
    process.exit(1);
});
