#!/usr/bin/env node

/**
 * Analisa `.ai-doc/data/analysis/insights/insights.json` e
 * gera recomendações proativas (Markdown ou JSON).
 *
 * Uso:
 *   node .../insights-recommend.mjs
 *   node .../insights-recommend.mjs --format=json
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

function parseFlags(rawArgs) {
    return rawArgs.reduce((flags, arg) => {
        if (!arg.startsWith('--')) return flags;
        const [key, value] = arg.replace(/^--/, '').split('=');
        flags[key] = value ?? true;
        return flags;
    }, {});
}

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

function pickDangerousAlerts(alerts = []) {
    return alerts.filter((alert) => SEVERITY_WEIGHT[alert.severity] >= SEVERITY_WEIGHT.high);
}

function deriveAutomatedRecommendations(data) {
    const recs = new Set(data.recommended_actions ?? []);

    const dangerous = pickDangerousAlerts(data.alerts);
    dangerous.forEach((alert) => {
        const hint = `⚠️ ${alert.severity.toUpperCase()} em ${alert.source}: ${alert.message}`;
        recs.add(hint);
    });

    if ((data.latest_events?.logs?.severity ?? '') === 'critical') {
        recs.add('📋 Abrir task de incident response para os erros críticos em logs.');
    }

    if ((data.latest_events?.tasks?.severity ?? '') === 'high' && data.latest_events?.tasks?.metadata?.blocking) {
        recs.add('🧩 Desbloquear tasks estratégicas bloqueadas no ClickUp antes do próximo deploy.');
    }

    if (SEVERITY_WEIGHT[data.overall_risk] >= SEVERITY_WEIGHT.high) {
        recs.add('🚨 Acionar time para revisão emergencial (overall risk >= high).');
    }

    return Array.from(recs);
}

function buildSummary(data) {
    const generatedAt = data.generated_at ?? new Date().toISOString();
    const overallRisk = data.overall_risk ?? 'unknown';
    const dangerousAlerts = pickDangerousAlerts(data.alerts);
    const recommendations = deriveAutomatedRecommendations(data);

    return {
        generatedAt,
        overallRisk,
        totals: data.totals ?? {},
        dangerousAlerts,
        latestEvents: data.latest_events ?? {},
        recommendations
    };
}

function formatMarkdown(summary) {
    const lines = [];
    lines.push('# 🛰️ Insights – Recomendações Proativas');
    lines.push('');
    lines.push(`- **Gerado em:** ${summary.generatedAt}`);
    lines.push(`- **Fonte:** ${path.relative(PROJECT_ROOT, INSIGHTS_FILE)}`);
    lines.push(`- **Overall Risk:** \`${summary.overallRisk}\``);
    lines.push('');

    lines.push('## ⚡ Alertas críticos');
    if (!summary.dangerousAlerts.length) {
        lines.push('> ✅ Nenhum alerta crítico no momento.');
    } else {
        summary.dangerousAlerts.forEach((alert) => {
            lines.push(
                `- **${alert.severity.toUpperCase()}** | ${alert.source} → ${alert.message} _( ${alert.timestamp} )_`
            );
        });
    }

    lines.push('');
    lines.push('## ✅ Ações recomendadas');
    if (!summary.recommendations.length) {
        lines.push('> Sem ações pendentes.');
    } else {
        summary.recommendations.forEach((action, idx) => {
            lines.push(`${idx + 1}. ${action}`);
        });
    }

    lines.push('');
    lines.push('## 🧭 Últimos eventos relevantes');
    const latestEntries = Object.entries(summary.latestEvents);
    if (!latestEntries.length) {
        lines.push('> Sem eventos recentes.');
    } else {
        latestEntries.forEach(([source, event]) => {
            lines.push(`- **${source}** → ${event.message} _( ${event.timestamp} )_`);
        });
    }

    return lines.join('\n');
}

async function main() {
    const flags = parseFlags(process.argv.slice(2));
    const data = await loadInsights();
    const summary = buildSummary(data);

    if (flags.format === 'json') {
        console.log(JSON.stringify(summary, null, 2));
        return;
    }

    console.log(formatMarkdown(summary));
}

main().catch((error) => {
    console.error('Erro ao gerar recomendações:', error.message);
    process.exit(1);
});
