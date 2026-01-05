#!/usr/bin/env node

/**
 * Lê `.ai-doc/data/analysis/insights/insights.json` e,
 * quando `overall_risk >= high` ou existirem alertas high/critical,
 * registra automaticamente um post no coffee-break (`timeline.json`).
 *
 * Uso:
 *   npm run ai:insights:alert
 *   npm run ai:insights:alert -- --agent AI-STRANGE --mood "🚨 alerta" --task AI-FOO--TASK-...
 */

import { promises as fs } from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { v4 as uuid } from 'uuid';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const AI_DOC_ROOT = path.resolve(__dirname, '..', '..', '..');
const PROJECT_ROOT = path.resolve(AI_DOC_ROOT, '..');
const INSIGHTS_FILE = path.join(AI_DOC_ROOT, 'data', 'analysis', 'insights', 'insights.json');

const COFFEE_DIR = path.join(AI_DOC_ROOT, 'data', 'coffee-break');
const TIMELINE_FILE = path.join(COFFEE_DIR, 'timeline.json');
const LAST_POST_FILE = path.join(COFFEE_DIR, 'last-post.json');
const MOODS_DIR = path.join(COFFEE_DIR, 'moods');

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

function pickSevereAlerts(alerts = [], minWeight) {
    return alerts.filter((alert) => (SEVERITY_WEIGHT[alert.severity] ?? 0) >= minWeight);
}

async function ensureCoffeeStructure() {
    await fs.mkdir(COFFEE_DIR, { recursive: true });
    await fs.mkdir(MOODS_DIR, { recursive: true });

    try {
        await fs.access(TIMELINE_FILE);
    } catch {
        await fs.writeFile(TIMELINE_FILE, '[]');
    }
}

async function loadTimeline() {
    try {
        const raw = await fs.readFile(TIMELINE_FILE, 'utf-8');
        return JSON.parse(raw);
    } catch {
        return [];
    }
}

async function saveTimeline(timeline) {
    const MAX_ITEMS = 200;
    const trimmed = timeline.slice(-MAX_ITEMS);
    await fs.writeFile(TIMELINE_FILE, JSON.stringify(trimmed, null, 2));
}

async function saveLastPost(entry) {
    await fs.writeFile(LAST_POST_FILE, JSON.stringify(entry, null, 2));
}

async function appendMood(agent, entry) {
    const note = `### ${entry.timestamp}\n- Mood: ${entry.mood}\n- Foco: ${entry.focus || '—'}\n- ${entry.message}\n\n`;
    await fs.appendFile(path.join(MOODS_DIR, `${agent}.md`), note);
}

function buildMessage(overallRisk, alerts) {
    const headline = `Alerta Insights: overall risk ${overallRisk.toUpperCase()}`;
    if (!alerts.length) return headline;
    const details = alerts
        .slice(0, 3)
        .map((alert) => `${alert.source} ${alert.severity.toUpperCase()} → ${alert.message}`)
        .join(' | ');
    return `${headline}. ${details}`;
}

function deriveFocus(recommendations = []) {
    if (!recommendations.length) return 'Monitorar insights';
    return recommendations[0];
}

async function main() {
    const flags = parseFlags(process.argv.slice(2));
    const minSeverity = (flags['min-severity'] ?? 'high').toLowerCase();
    const minWeight = SEVERITY_WEIGHT[minSeverity] ?? SEVERITY_WEIGHT.high;

    const data = await loadInsights();
    const overallWeight = SEVERITY_WEIGHT[data.overall_risk] ?? 0;
    const severeAlerts = pickSevereAlerts(data.alerts, minWeight);

    if (overallWeight < minWeight && !severeAlerts.length) {
        console.log('ℹ️ Nenhum alerta acima do limiar configurado. Nenhum post criado.');
        return;
    }

    await ensureCoffeeStructure();
    const timeline = await loadTimeline();

    const entry = {
        id: uuid(),
        timestamp: new Date().toISOString(),
        agent: flags.agent || 'AI-ORIONZEN',
        mood: flags.mood || '🚨 alerta',
        message: buildMessage(data.overall_risk ?? 'unknown', severeAlerts),
        focus: flags.focus || deriveFocus(data.recommended_actions),
        task: flags.task || null,
        links: [
            path.relative(PROJECT_ROOT, INSIGHTS_FILE),
            'artifacts://insights-recommend.md'
        ]
    };

    timeline.push(entry);
    await saveTimeline(timeline);
    await saveLastPost(entry);
    await appendMood(entry.agent, entry);

    console.log('☕ Coffee-break alert registrado com sucesso:');
    console.log(`- Agente: ${entry.agent}`);
    console.log(`- Mood  : ${entry.mood}`);
    console.log(`- Msg   : ${entry.message}`);
}

main().catch((error) => {
    console.error('Erro ao publicar alerta no coffee-break:', error.message);
    process.exit(1);
});
