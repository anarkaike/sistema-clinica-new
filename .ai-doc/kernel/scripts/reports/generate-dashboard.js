import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';
import matter from 'gray-matter';

const PROJECT_ROOT = process.cwd();
const TASKS_ROOT = path.join(PROJECT_ROOT, '.ai-doc/data/tasks');
const TEMPLATE_FILE = path.join(PROJECT_ROOT, '.ai-doc/ai-modules/___reports/templates/tmp--reports--dashboard.md');
const OUTPUT_FILE = path.join(PROJECT_ROOT, '.ai-doc/data/reports/dashboard-report.md');
const PUBLIC_OUTPUT_FILE = path.join(PROJECT_ROOT, 'docs/99--metrics/dashboard.md');
const AUTO_CONSCIOUS_LOG = path.join(PROJECT_ROOT, '.ai-doc/data/reports/auto-consciousness-log.md');
const IDENTITIES_FILE = path.join(PROJECT_ROOT, '.ai-doc/data/identity/identities.json');

function ensureDir(filePath) {
    const dir = path.dirname(filePath);
    if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
    }
}

function getGitBranch() {
    try {
        return execSync('git branch --show-current', { cwd: PROJECT_ROOT, stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim();
    } catch {
        return 'unknown';
    }
}

function readTasks() {
    if (!fs.existsSync(TASKS_ROOT)) return [];
    return fs.readdirSync(TASKS_ROOT)
        .filter(name => name.toLowerCase().endsWith('.md') && name.toLowerCase() !== 'readme.md')
        .map(name => {
            const fullPath = path.join(TASKS_ROOT, name);
            const content = fs.readFileSync(fullPath, 'utf8');
            const { data, content: body } = matter(content);
            const slug = name.replace('.md', '');
            return {
                filename: name,
                slug,
                frontmatter: data || {},
                body,
                updatedAt: fs.statSync(fullPath).mtime,
            };
        });
}

function groupCounts(tasks, field, fallback = 'unknown') {
    return tasks.reduce((acc, task) => {
        const key = (task.frontmatter[field] || fallback).toString();
        acc[key] = (acc[key] || 0) + 1;
        return acc;
    }, {});
}

function buildMermaidPie(counts) {
    const entries = Object.entries(counts);
    if (entries.length === 0) return 'No data';
    const lines = entries.map(([label, value]) => `  "${label}" : ${value}`).join('\n');
    return `\`\`\`mermaid
pie title Distribuição por Status
${lines}
\`\`\``;
}

function formatAlerts(tasks) {
    const alerts = [];
    const blocked = tasks.filter(t => t.frontmatter.status === 'blocked');
    if (blocked.length > 0) {
        alerts.push(`- ⛔ Existem ${blocked.length} tasks bloqueadas. Avaliar prioridade e remover impedimentos.`);
    }
    const noOwner = tasks.filter(t => !t.frontmatter.owner);
    if (noOwner.length > 0) {
        alerts.push(`- ❓ ${noOwner.length} tasks sem owner definido (campo \`owner\`).`);
    }
    const stale = tasks.filter(t => {
        if (!t.frontmatter.status || t.frontmatter.status === 'done') return false;
        const diffDays = (Date.now() - new Date(t.updatedAt).getTime()) / (1000 * 60 * 60 * 24);
        return diffDays >= 5;
    });
    if (stale.length > 0) {
        alerts.push(`- 🕒 ${stale.length} tasks sem atualização há 5 dias ou mais.`);
    }
    return alerts.length > 0 ? alerts.join('\n') : '- ✅ Nenhum alerta crítico.';
}

function formatDetailed(tasks) {
    if (tasks.length === 0) return '_Nenhuma task ativa na fila._';
    const sorted = [...tasks].sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt));
    return sorted.slice(0, 8).map(task => {
        const status = task.frontmatter.status || 'unknown';
        const owner = task.frontmatter.owner || 'N/A';
        const priority = task.frontmatter.priority ? ` | Prioridade: ${task.frontmatter.priority}` : '';
        const epic = task.frontmatter.epic_id ? ` | Epic: ${task.frontmatter.epic_id}` : '';
        return `### ${task.slug}
- Status: **${status}**
- Owner: ${owner}${priority}${epic}
- Atualizado em: ${new Date(task.updatedAt).toLocaleString()}
- Arquivo: \`${task.filename}\`
`;
    }).join('\n');
}

function renderTemplate(template, context) {
    return template.replace(/{{(.*?)}}/g, (_, key) => context[key.trim()] ?? '');
}

function parseAutoConsciousLog() {
    if (!fs.existsSync(AUTO_CONSCIOUS_LOG)) {
        return {
            totalEntries: 0,
            totalTasks: 0,
            totalAnalyses: 0,
            latestEntries: [],
        };
    }

    const content = fs.readFileSync(AUTO_CONSCIOUS_LOG, 'utf8');
    const entries = content
        .split(/^## /m)
        .filter((chunk) => chunk.trim().length > 0)
        .map((chunk) => chunk.trim());

    let totalTasks = 0;
    let totalAnalyses = 0;

    const parsedEntries = entries.map((chunk) => {
        const [headerLine, ...rest] = chunk.split('\n');
        const timestamp = headerLine.split('·')[0]?.trim() || 'N/D';
        const body = rest.join('\n');

        const taskMatches = body.match(/Task:\s*@.+/g) || [];
        const analysisMatches = body.match(/Analysis:\s*@.+/g) || [];

        totalTasks += taskMatches.length;
        totalAnalyses += analysisMatches.length;

        return {
            timestamp,
            body,
            tasks: taskMatches,
            analyses: analysisMatches,
        };
    });

    return {
        totalEntries: parsedEntries.length,
        totalTasks,
        totalAnalyses,
        latestEntries: parsedEntries.slice(0, 3),
    };
}

function formatAutoConsciousSummary(metrics) {
    if (metrics.totalEntries === 0) {
        return '- 🤖 Sem registros de Auto Consciência no período.';
    }

    return [
        `- Registros analisados: **${metrics.totalEntries}**`,
        `- Tasks criadas automaticamente: **${metrics.totalTasks}**`,
        `- Análises criadas automaticamente: **${metrics.totalAnalyses}**`,
    ].join('\n');
}

function formatAutoConsciousDetails(metrics) {
    if (metrics.latestEntries.length === 0) {
        return '_Sem entradas recentes no log._';
    }

    return metrics.latestEntries
        .map((entry) => {
            const tasksList = entry.tasks.length
                ? entry.tasks.map((line) => `    - ${line}`).join('\n')
                : '    - Nenhuma task';
            const analysesList = entry.analyses.length
                ? entry.analyses.map((line) => `    - ${line}`).join('\n')
                : '    - Nenhuma análise';

            return `### ${entry.timestamp}
- Tasks:
${tasksList}
- Análises:
${analysesList}
- Resumo:
${entry.body.split('\n').slice(0, 3).join('\n')}
`;
        })
        .join('\n');
}

function getPersonaMetrics() {
    if (!fs.existsSync(IDENTITIES_FILE)) {
        return { idle: 0, locked: 0, total: 0, lockedOver8h: [] };
    }
    try {
        const identities = JSON.parse(fs.readFileSync(IDENTITIES_FILE, 'utf-8'));
        const active = identities.active || [];
        const now = Date.now();
        const THRESHOLD_MS = 8 * 60 * 60 * 1000;

        let idle = 0;
        let locked = 0;
        const lockedOver8h = [];

        active.forEach((entry) => {
            const status = entry.state?.status || 'idle';
            if (status === 'locked') {
                locked++;
                const lastSeen = entry.state?.last_seen ? Date.parse(entry.state.last_seen) : null;
                if (lastSeen && (now - lastSeen) > THRESHOLD_MS) {
                    lockedOver8h.push(entry.persona);
                }
            } else {
                idle++;
            }
        });

        return { idle, locked, total: active.length, lockedOver8h };
    } catch {
        return { idle: 0, locked: 0, total: 0, lockedOver8h: [] };
    }
}

function buildPersonaPie(metrics) {
    if (metrics.total === 0) return 'No persona data';
    return `\`\`\`mermaid
pie title Personas: Idle vs Locked
  "Idle" : ${metrics.idle}
  "Locked" : ${metrics.locked}
\`\`\``;
}

function formatPersonaAlerts(metrics) {
    if (metrics.lockedOver8h.length === 0) {
        return '- ✅ Nenhuma persona travada há mais de 8h.';
    }
    return `- ⚠️ **Personas locked > 8h**: ${metrics.lockedOver8h.join(', ')}. Execute \`npm run ai:scheduler --force\` para liberar.`;
}

function main() {
    console.log('📊 Gerando dashboard da fila única...');
    if (!fs.existsSync(TEMPLATE_FILE)) {
        throw new Error(`Template não encontrado em ${TEMPLATE_FILE}`);
    }

    const template = fs.readFileSync(TEMPLATE_FILE, 'utf8');
    const tasks = readTasks();

    const statusCounts = groupCounts(tasks, 'status');
    const ownerCounts = groupCounts(tasks, 'owner', 'Sem owner');

    const autoConsciousMetrics = parseAutoConsciousLog();
    const personaMetrics = getPersonaMetrics();

    const context = {
        REPORT_TITLE: 'Dashboard da Fila Única',
        DATE_TIME: new Date().toLocaleString(),
        EXECUTOR: process.env.USER || 'AI Kernel',
        CURRENT_BRANCH: getGitBranch(),
        ENVIRONMENT_INFO: process.env.NODE_ENV || 'local',
        ACTIVE_TASKS_COUNT: tasks.length,
        GENERATOR_SCRIPT: 'kernel/scripts/reports/generate-dashboard.js',
        CONTEXT_ALERTS: formatAlerts(tasks) + '\n' + formatPersonaAlerts(personaMetrics),
        EXECUTIVE_SUMMARY: `- **Tasks ativas**: ${tasks.length}\n- **Owners ativos**: ${Object.keys(ownerCounts).length}\n- **Status principais**: ${Object.entries(statusCounts).map(([k, v]) => `${k} (${v})`).join(', ') || 'N/A'}\n- **Personas**: ${personaMetrics.idle} idle, ${personaMetrics.locked} locked`,
        MERMAID_CHARTS: buildMermaidPie(statusCounts) + '\n\n' + buildPersonaPie(personaMetrics),
        AUTO_CONSCIOUS_SUMMARY: formatAutoConsciousSummary(autoConsciousMetrics),
        AUTO_CONSCIOUS_DETAILS: formatAutoConsciousDetails(autoConsciousMetrics),
        DETAILED_CONTENT: formatDetailed(tasks),
        RAW_LOGS: JSON.stringify({ statusCounts, ownerCounts, personaMetrics }, null, 2),
    };

    const rendered = renderTemplate(template, context);
    ensureDir(OUTPUT_FILE);
    fs.writeFileSync(OUTPUT_FILE, rendered, 'utf8');
    console.log(`✅ Dashboard atualizado em ${OUTPUT_FILE}`);

    ensureDir(PUBLIC_OUTPUT_FILE);
    fs.writeFileSync(PUBLIC_OUTPUT_FILE, rendered, 'utf8');
    console.log(`🌐 Espelho público atualizado em ${PUBLIC_OUTPUT_FILE}`);
}

main();
