#!/usr/bin/env node
/**
 * Gera sugestões para a sessão "🧠 Auto Consciência" com base em relatórios reais.
 *
 * Pode ser usado como módulo (`const { generateAutoConsciousness } = require(...);`)
 * ou via CLI:
 *
 *   node .ai-doc/kernel/scripts/responses/auto-consciousness.cjs --pretty
 *
 */

const fs = require('fs');
const path = require('path');

const rootDir = path.resolve(__dirname, '../../../..');
const reportsDir = path.join(rootDir, '.ai-doc', 'data', 'reports');
const { resolveQueuePaths } = require('../_core/utils/scheduler.cjs');
const { queueDir, queueInboxDir } = resolveQueuePaths(rootDir);
const tasksDir = path.join(rootDir, '.ai-doc', 'data', 'tasks');
const analysisDir = path.join(rootDir, '.ai-doc', 'data', 'analysis');
const presencePath = path.join(rootDir, '.ai-doc', 'data', 'live-state', 'presence.json');
const logPath = path.join(reportsDir, 'auto-consciousness-log.md');

function readFileIfExists(filePath) {
    if (!fs.existsSync(filePath)) return null;
    return fs.readFileSync(filePath, 'utf8');
}

function analyzeLintReport() {
    const lintPath = path.join(reportsDir, 'lint-report.md');
    const content = readFileIfExists(lintPath);
    if (!content) return null;

    const hasWarnings = /⚠️|warning|WARN/gi.test(content);
    if (hasWarnings) {
        return {
            key: 'lint',
            message: `⚠️ Lint report ainda aponta avisos — rodar \`npm run ai:lint\` e zerar pendências (${path.relative(rootDir, lintPath)}).`,
            actions: [
                {
                    type: 'task',
                    slug: 'zerar-lint-report',
                    title: 'Zerar lint report pendente',
                    priority: 'high',
                    source: path.relative(rootDir, lintPath),
                },
                {
                    type: 'analysis',
                    slug: 'health-check-lint',
                    title: 'Health Check de qualidade (lint)',
                    source: path.relative(rootDir, lintPath),
                },
            ],
        };
    }
    return {
        key: 'lint',
        message: '✅ Lint report limpo — manter rotina diária para evitar regressões.',
    };
}

function analyzeQueue() {
    const queuePath = path.join(queueDir, 'queue.md');
    const inboxPath = queueInboxDir;

    const queueContent = readFileIfExists(queuePath);
    const inboxFiles = fs.existsSync(inboxPath)
        ? fs.readdirSync(inboxPath).filter((file) => file.endsWith('.md'))
        : [];

    const pendingQueue = queueContent ? (queueContent.match(/- \[ \]/g) || []).length : 0;
    const pendingInbox = inboxFiles.length;

    if (!pendingQueue && !pendingInbox) {
        return {
            key: 'queue',
            message: '✅ Queue está vazia — nada bloqueando a esteira de automações.',
        };
    }

    return {
        key: 'queue',
        message: `📥 Queue ainda tem ${pendingQueue} itens na playlist e ${pendingInbox} arquivos no inbox — priorizar processamento.`,
        actions: [
            {
                type: 'task',
                slug: 'processar-queue',
                title: 'Processar itens pendentes na queue',
                priority: pendingQueue + pendingInbox > 1 ? 'high' : 'normal',
                source: queueContent ? path.relative(rootDir, queuePath) : path.relative(rootDir, inboxPath),
            },
            ...(pendingInbox > 0
                ? [
                    {
                        type: 'analysis',
                        slug: 'auditoria-queue',
                        title: 'Auditoria da queue/inbox',
                        source: queueContent ? path.relative(rootDir, queuePath) : path.relative(rootDir, inboxPath),
                    },
                ]
                : []),
        ],
    };
}

function analyzeTasksMovement() {
    const movementPath = path.join(reportsDir, 'tasks-movement-report.md');
    const content = readFileIfExists(movementPath);
    if (!content) return null;

    const activeMatch = content.match(/Tasks ativas\s*\|\s*(\d+)/i);
    const activeCount = activeMatch ? parseInt(activeMatch[1], 10) : 0;

    if (activeCount > 0) {
        return {
            key: 'tasks',
            message: `🗂️ Existem ${activeCount} tasks ativas na fila única — revisar prioridades e mover o que estiver pronto.`,
            actions: activeCount >= 5
                ? [
                    {
                        type: 'analysis',
                        slug: 'health-check-fila-unica',
                        title: 'Health Check da fila única',
                        source: path.relative(rootDir, movementPath),
                    },
                ]
                : undefined,
        };
    }

    return {
        key: 'tasks',
        message: '✅ Fila única sem tasks ativas — aproveitar para rodar manutenções preventivas.',
    };
}

function analyzePresence() {
    const json = readFileIfExists(presencePath);
    if (!json) return null;

    try {
        const presence = JSON.parse(json);
        const startedAt = presence.session_started_at
            ? new Date(presence.session_started_at).toLocaleString('pt-BR')
            : null;
        if (startedAt) {
            return {
                key: 'presence',
                message: `🧭 Sessão atual iniciou em ${startedAt} — garantir handoff/documentação antes de encerrar.`,
            };
        }
    } catch (error) {
        return {
            key: 'presence',
            message: '⚠️ Não consegui ler presence.json — verificar consistência do live-state.',
        };
    }

    return null;
}

function buildInsightsDetailed() {
    const insights = [];

    const lintInsight = analyzeLintReport();
    if (lintInsight) insights.push(lintInsight);

    const queueInsight = analyzeQueue();
    if (queueInsight) insights.push(queueInsight);

    const tasksInsight = analyzeTasksMovement();
    if (tasksInsight) insights.push(tasksInsight);

    const presenceInsight = analyzePresence();
    if (presenceInsight) insights.push(presenceInsight);

    if (insights.length === 0) {
        insights.push({
            key: 'general',
            message: '💡 Sem sinais pendentes — usar janela livre para propor refactors ou automações.',
        });
    }

    const createdArtifacts = applyAutoActions(insights);
    appendLog(insights, createdArtifacts);

    const prioritized = [
        ...insights.filter((entry) => entry.actions),
        ...insights.filter((entry) => !entry.actions),
    ];

    return prioritized;
}

function buildInsights() {
    return buildInsightsDetailed().slice(0, 3);
}

function formatPayload(insights) {
    const payload = {};
    insights.forEach((entry, index) => {
        payload[`SELF_AWARE_ITEM_${index + 1}`] = entry.message;
    });
    return payload;
}

function output(insights, { pretty } = {}) {
    const payload = formatPayload(insights);
    if (pretty) {
        console.log(JSON.stringify(payload, null, 2));
    } else {
        console.log(JSON.stringify(payload));
    }
}

function ensureDir(dirPath) {
    if (!fs.existsSync(dirPath)) {
        fs.mkdirSync(dirPath, { recursive: true });
    }
}

function readPresence() {
    const json = readFileIfExists(presencePath);
    if (!json) return {};
    try {
        return JSON.parse(json);
    } catch (error) {
        return {};
    }
}

function slugify(value) {
    return value
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '')
        .substring(0, 50);
}

function formatDate(date, separator = '-') {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return separator === '' ? `${year}${month}${day}` : `${year}${separator}${day}`;
}

function ensureTaskForAction(action, entry) {
    ensureDir(tasksDir);

    const presence = readPresence();
    const persona = presence.current_identity || 'AI-AUTO';
    const personaSlug = persona.replace(/[^A-Za-z0-9-]/g, '') || 'AI-AUTO';
    const now = new Date();
    const fileDate = formatDate(now, '');
    const startDate = formatDate(now);
    const slug = slugify(action.slug || entry.key || 'auto-insight');
    const fileName = `${personaSlug}--TASK-${fileDate}-${slug}.md`;
    const absolutePath = path.join(tasksDir, fileName);

    if (fs.existsSync(absolutePath)) {
        return path.relative(rootDir, absolutePath);
    }

    const content = `---
type: auto-consciousness
status: in_progress
owner: ${persona} (Auto)
start_date: ${startDate}
priority: ${action.priority || 'normal'}
links:
  - ${action.source || 'auto-consciousness'}
---

## Contexto
${entry.message}

## Mapa de Contexto
- Insight gerado automaticamente pela Auto Consciência.
- Origem: ${action.source || 'N/D'}

## Passo a Passo
- [ ] Resolver o insight descrito acima.

## DoD
- [ ] Insight resolvido e evidências anexadas.
- [ ] Documentação/relatórios atualizados.
`;

    fs.writeFileSync(absolutePath, content);
    return path.relative(rootDir, absolutePath);
}

function applyAutoActions(entries) {
    const artifacts = [];
    entries.forEach((entry) => {
        if (!entry.actions || entry.actions.length === 0) return;
        entry.actions.forEach((action) => {
            if (action.type === 'task') {
                const taskPath = ensureTaskForAction(action, entry);
                if (taskPath) {
                    entry.message = `${entry.message} → Task: @${taskPath}`;
                    artifacts.push({ type: 'task', path: taskPath });
                }
            } else if (action.type === 'analysis') {
                const analysisPath = ensureAnalysisForAction(action, entry);
                if (analysisPath) {
                    entry.message = `${entry.message} → Analysis: @${analysisPath}`;
                    artifacts.push({ type: 'analysis', path: analysisPath });
                }
            }
        });
    });
    return artifacts;
}

function ensureAnalysisForAction(action, entry) {
    ensureDir(analysisDir);

    const presence = readPresence();
    const persona = presence.current_identity || 'AI-AUTO';
    const personaSlug = persona.replace(/[^A-Za-z0-9-]/g, '') || 'AI-AUTO';
    const now = new Date();
    const fileDate = formatDate(now, '');
    const dateHeader = formatDate(now, '-');
    const slug = slugify(action.slug || `${entry.key}-analysis`);
    const fileName = `${personaSlug}--ANALYSIS-${fileDate}-${slug}.md`;
    const absolutePath = path.join(analysisDir, fileName);

    if (fs.existsSync(absolutePath)) {
        return path.relative(rootDir, absolutePath);
    }

    const content = `---
type: auto-consciousness
status: in_progress
owner: ${persona} (Auto)
started_at: ${dateHeader}
source: ${action.source || 'auto-consciousness'}
---

# ${action.title}

## Diagnóstico
- ${entry.message}

## Hipóteses / Próximos Passos
- [ ] Confirmar causa raiz do insight acima.
- [ ] Definir plano de mitigação e registrar tarefas necessárias.

## Evidências
- Origem: ${action.source || 'N/D'}
`;

    fs.writeFileSync(absolutePath, content);
    return path.relative(rootDir, absolutePath);
}

function appendLog(entries, artifacts) {
    ensureDir(path.dirname(logPath));
    const timestamp = new Date().toISOString();
    const presence = readPresence();
    const persona = presence.current_identity || 'AI-AUTO';

    const header = `## ${timestamp} · ${persona}\n`;
    const bodyLines = entries.map((entry, idx) => `- ${idx + 1}. ${entry.message}`);
    const artifactLines = artifacts.length
        ? `\nArtifacts:\n${artifacts.map((item) => `  - ${item.type}: @${item.path}`).join('\n')}\n`
        : '\n';

    if (!fs.existsSync(logPath)) {
        fs.writeFileSync(logPath, '# 🧠 Auto Consciência Log\n\n');
    }

    fs.appendFileSync(logPath, `${header}${bodyLines.join('\n')}\n${artifactLines}\n`);
}

function generateAutoConsciousness() {
    const insights = buildInsights();
    return formatPayload(insights);
}

if (require.main === module) {
    const pretty = process.argv.includes('--pretty');
    const insights = buildInsights();
    output(insights, { pretty });
} else {
    module.exports = { generateAutoConsciousness, buildInsightsDetailed };
}
