import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';
import matter from 'gray-matter';

const PROJECT_ROOT = path.resolve(process.cwd(), '..', '..', '..');
const TASKS_ROOT = path.join(PROJECT_ROOT, '.ai-doc/data/tasks');
const TEMPLATE_FILE = path.join(PROJECT_ROOT, '.ai-doc/ai-modules/___reports/templates/tmp--reports--dashboard.md');
const OUTPUT_FILE = path.join(PROJECT_ROOT, '.ai-doc/data/reports/dashboard-report.md');
const PUBLIC_OUTPUT_FILE = path.join(PROJECT_ROOT, 'docs/99--metrics/dashboard.md');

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

function main() {
    console.log('📊 Gerando dashboard da fila única...');
    if (!fs.existsSync(TEMPLATE_FILE)) {
        throw new Error(`Template não encontrado em ${TEMPLATE_FILE}`);
    }

    const template = fs.readFileSync(TEMPLATE_FILE, 'utf8');
    const tasks = readTasks();

    const statusCounts = groupCounts(tasks, 'status');
    const ownerCounts = groupCounts(tasks, 'owner', 'Sem owner');

    const context = {
        REPORT_TITLE: 'Dashboard da Fila Única',
        DATE_TIME: new Date().toLocaleString(),
        EXECUTOR: process.env.USER || 'AI Kernel',
        CURRENT_BRANCH: getGitBranch(),
        ENVIRONMENT_INFO: process.env.NODE_ENV || 'local',
        ACTIVE_TASKS_COUNT: tasks.length,
        GENERATOR_SCRIPT: 'kernel/scripts/reports/generate-dashboard.js',
        CONTEXT_ALERTS: formatAlerts(tasks),
        EXECUTIVE_SUMMARY: `- **Tasks ativas**: ${tasks.length}\n- **Owners ativos**: ${Object.keys(ownerCounts).length}\n- **Status principais**: ${Object.entries(statusCounts).map(([k, v]) => `${k} (${v})`).join(', ') || 'N/A'}`,
        MERMAID_CHARTS: buildMermaidPie(statusCounts),
        DETAILED_CONTENT: formatDetailed(tasks),
        RAW_LOGS: JSON.stringify({ statusCounts, ownerCounts }, null, 2),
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
