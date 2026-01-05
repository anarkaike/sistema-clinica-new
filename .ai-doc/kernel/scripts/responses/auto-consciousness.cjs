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
const queueDir = path.join(rootDir, '.ai-doc', 'queue');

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
        return `⚠️ Lint report ainda aponta avisos — rodar \`npm run ai:lint\` e zerar pendências (${path.relative(rootDir, lintPath)}).`;
    }
    return '✅ Lint report limpo — manter rotina diária para evitar regressões.';
}

function analyzeQueue() {
    const queuePath = path.join(queueDir, 'queue.md');
    const inboxPath = path.join(queueDir, 'inbox');

    const queueContent = readFileIfExists(queuePath);
    const inboxFiles = fs.existsSync(inboxPath)
        ? fs.readdirSync(inboxPath).filter((file) => file.endsWith('.md'))
        : [];

    const pendingQueue = queueContent ? (queueContent.match(/- \[ \]/g) || []).length : 0;
    const pendingInbox = inboxFiles.length;

    if (!pendingQueue && !pendingInbox) {
        return '✅ Queue está vazia — nada bloqueando a esteira de automações.';
    }

    return `📥 Queue ainda tem ${pendingQueue} itens na playlist e ${pendingInbox} arquivos no inbox — priorizar processamento.`;
}

function analyzeTasksMovement() {
    const movementPath = path.join(reportsDir, 'tasks-movement-report.md');
    const content = readFileIfExists(movementPath);
    if (!content) return null;

    const activeMatch = content.match(/Tasks ativas\s*\|\s*(\d+)/i);
    const activeCount = activeMatch ? parseInt(activeMatch[1], 10) : 0;

    if (activeCount > 0) {
        return `🗂️ Existem ${activeCount} tasks ativas na fila única — revisar prioridades e mover o que estiver pronto.`;
    }

    return '✅ Fila única sem tasks ativas — aproveitar para rodar manutenções preventivas.';
}

function analyzePresence() {
    const presencePath = path.join(rootDir, '.ai-doc', 'data', 'live-state', 'presence.json');
    const json = readFileIfExists(presencePath);
    if (!json) return null;

    try {
        const presence = JSON.parse(json);
        const startedAt = presence.session_started_at
            ? new Date(presence.session_started_at).toLocaleString('pt-BR')
            : null;
        if (startedAt) {
            return `🧭 Sessão atual iniciou em ${startedAt} — garantir handoff/documentação antes de encerrar.`;
        }
    } catch (error) {
        return '⚠️ Não consegui ler presence.json — verificar consistência do live-state.';
    }

    return null;
}

function buildInsights() {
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
        insights.push('💡 Sem sinais pendentes — usar janela livre para propor refactors ou automações.');
    }

    return insights.slice(0, 3);
}

function formatPayload(insights) {
    const payload = {};
    insights.forEach((text, index) => {
        payload[`SELF_AWARE_ITEM_${index + 1}`] = text;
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

function generateAutoConsciousness() {
    const insights = buildInsights();
    return formatPayload(insights);
}

if (require.main === module) {
    const pretty = process.argv.includes('--pretty');
    const insights = buildInsights();
    output(insights, { pretty });
} else {
    module.exports = { generateAutoConsciousness };
}
