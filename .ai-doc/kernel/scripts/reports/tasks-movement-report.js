import fs from 'fs';
import path from 'path';
import dayjs from 'dayjs';
import matter from 'gray-matter';
import { execSync } from 'child_process';

/**
 * Relatório de Movimentações de Tasks
 *
 * Rastreia criação, movimentação e conclusão de tasks para auditoria
 * dentro do modelo de fila única (.ai-doc/data/tasks/).
 */

const TASKS_ROOT = path.resolve(process.cwd(), '.ai-doc/data/tasks');
const OUTPUT_FILE = path.resolve(process.cwd(), '.ai-doc/data/reports/tasks-movement-report.md');
const REPORTS_DIR = path.dirname(OUTPUT_FILE);

const DEFAULT_LIMIT = 30;
const DAYS_TO_ANALYZE = 30;
const STALE_THRESHOLD_DAYS = 5;
const STATUS_ALLOWLIST = ['in_progress', 'blocked', 'waiting', 'review', 'done'];

function ensureDirectory(dir) {
    if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
    }
}

function getGitBranch() {
    try {
        return execSync('git branch --show-current').toString().trim();
    } catch {
        return 'Unknown';
    }
}

function parseTaskFilename(filename) {
    const patterns = {
        agent: /^(AI-[A-Z0-9-]+|DEV-[A-Z0-9-]+|AE--AI-[A-Z0-9-]+|AE--)/,
        date: /TASK-(\d{8})-/,
        slug: /TASK-\d{8}-(.+)\.md$/
    };

    const agentMatch = filename.match(patterns.agent);
    const dateMatch = filename.match(patterns.date);
    const slugMatch = filename.match(patterns.slug);

    return {
        agent: agentMatch ? agentMatch[1] : 'UNKNOWN',
        date: dateMatch ? dayjs(dateMatch[1], 'YYYYMMDD') : null,
        slug: slugMatch ? slugMatch[1].replace(/-/g, ' ') : filename.replace('.md', ''),
        isAE: filename.startsWith('AE--')
    };
}

function getTaskFiles() {
    if (!fs.existsSync(TASKS_ROOT)) return [];

    return fs.readdirSync(TASKS_ROOT)
        .filter(name => name.endsWith('.md') && name.toLowerCase() !== 'readme.md')
        .map(name => {
            const fullPath = path.join(TASKS_ROOT, name);
            return {
                name,
                fullPath,
                stats: fs.statSync(fullPath)
            };
        });
}

function getTaskMovements() {
    const files = getTaskFiles();
    const movements = [];

    files.forEach(file => {
        const content = fs.readFileSync(file.fullPath, 'utf8');
        const { data: frontmatter } = matter(content);
        const parsed = parseTaskFilename(file.name);
        const status = frontmatter.status && STATUS_ALLOWLIST.includes(frontmatter.status)
            ? frontmatter.status
            : 'unknown';

        let gitHistory = [];
        try {
            const gitLog = execSync(
                `git log --follow --format="%H|%ai|%s" --name-status -- "${file.fullPath}"`,
                { encoding: 'utf8', cwd: process.cwd() }
            ).trim();

            if (gitLog) {
                const lines = gitLog.split('\n');
                let currentCommit = null;

                lines.forEach(line => {
                    if (line.includes('|')) {
                        const [hash, date, message] = line.split('|');
                        currentCommit = { hash, date: dayjs(date), message };
                    } else if (/^[AMR]/.test(line)) {
                        if (currentCommit) {
                            gitHistory.push({
                                ...currentCommit,
                                action: line.charAt(0),
                                path: line.substring(2)
                            });
                        }
                    }
                });
            }
        } catch {
            // arquivo ainda não versionado
        }

        movements.push({
            filename: file.name,
            fullPath: file.fullPath,
            currentStatus: status,
            agent: parsed.agent,
            taskDate: parsed.date,
            slug: parsed.slug,
            isAE: parsed.isAE,
            created: dayjs(file.stats.birthtime),
            modified: dayjs(file.stats.mtime),
            gitHistory,
            owner: frontmatter.owner || null,
            priority: frontmatter.priority || null
        });
    });

    movements.sort((a, b) => b.modified.valueOf() - a.modified.valueOf());
    return movements;
}

function analyzeMovements(movements) {
    const now = dayjs();
    const cutoffDate = now.subtract(DAYS_TO_ANALYZE, 'day');

    const recentMovements = movements.filter(m => m.modified.isAfter(cutoffDate));

    const stats = {
        total: movements.length,
        recent: recentMovements.length,
        byStatus: {},
        byAgent: {},
        aeCount: movements.filter(m => m.isAE).length,
        doneInsideQueue: movements.filter(m => m.currentStatus === 'done').length,
        stale: movements.filter(m => m.currentStatus !== 'done' && now.diff(m.modified, 'day') >= STALE_THRESHOLD_DAYS).length
    };

    movements.forEach(m => {
        stats.byStatus[m.currentStatus] = (stats.byStatus[m.currentStatus] || 0) + 1;
        stats.byAgent[m.agent] = (stats.byAgent[m.agent] || 0) + 1;
    });

    return stats;
}

function statusLabel(status) {
    const map = {
        done: 'Done',
        in_progress: 'In Progress',
        blocked: 'Blocked',
        waiting: 'Waiting',
        review: 'Review',
        unknown: 'Unknown'
    };
    return map[status] || status;
}

function statusEmoji(status) {
    const map = {
        done: '✅',
        in_progress: '🚧',
        blocked: '⛔',
        waiting: '🕒',
        review: '📝',
        unknown: '❓'
    };
    return map[status] || '❓';
}

function generateReport(movements, stats) {
    const now = dayjs();

    let report = `---
type: report
generated: ${now.format('YYYY-MM-DD HH:mm:ss')}
---

# 📊 Relatório de Movimentações da Fila Única

> **Gerado em**: ${now.format('DD/MM/YYYY HH:mm')}
> **Branch**: ${getGitBranch()}
> **Período analisado**: Últimos ${DAYS_TO_ANALYZE} dias

---

## 📈 Sumário Executivo

| Métrica | Valor |
| :--- | ---: |
| **Tasks ativas** | ${stats.total} |
| **Movimentações recentes** | ${stats.recent} |
| **Tasks 'done' ainda na fila** | ${stats.doneInsideQueue} |
| **Tasks estagnadas (≥${STALE_THRESHOLD_DAYS}d)** | ${stats.stale} |
| **Auto-Evolutions (AE)** | ${stats.aeCount} |

---

## 🎯 Distribuição por Status

| Status | Qtde | % |
| :--- | ---: | ---: |
`;

    Object.entries(stats.byStatus)
        .sort(([, a], [, b]) => b - a)
        .forEach(([status, count]) => {
            const percentage = ((count / stats.total) * 100 || 0).toFixed(1);
            report += `| ${statusLabel(status)} | ${count} | ${percentage}% |\n`;
        });

    report += `
---

## 👥 Distribuição por Agente

| Agente | Tasks |
| :--- | ---: |
`;

    Object.entries(stats.byAgent)
        .sort((a, b) => b[1] - a[1])
        .forEach(([agent, count]) => {
            report += `| **${agent}** | ${count} |\n`;
        });

    report += `
---

## 🔄 Últimas ${Math.min(DEFAULT_LIMIT, movements.length)} atualizações

`;

    movements.slice(0, DEFAULT_LIMIT).forEach((m, idx) => {
        const emoji = statusEmoji(m.currentStatus);
        const aeTag = m.isAE ? ' `[AE]`' : '';
        const daysAgo = now.diff(m.modified, 'day');
        const timeAgo = daysAgo === 0 ? 'hoje' : daysAgo === 1 ? 'ontem' : `${daysAgo}d atrás`;

        report += `### ${idx + 1}. ${emoji} ${m.slug}${aeTag}

- **Agente**: ${m.agent}
- **Owner (frontmatter)**: ${m.owner || 'N/A'}
- **Status**: ${statusLabel(m.currentStatus)}
- **Última modificação**: ${m.modified.format('DD/MM/YYYY HH:mm')} (${timeAgo})
- **Criado em**: ${m.created.format('DD/MM/YYYY HH:mm')}
- **Arquivo**: \`${m.filename}\`
${m.priority ? `- **Prioridade**: ${m.priority}\n` : ''}`;

        if (m.gitHistory.length > 0) {
            report += `<details>\n<summary>📜 Histórico Git (${m.gitHistory.length} commits)</summary>\n\n`;
            m.gitHistory.slice(0, 5).forEach(h => {
                const action = h.action === 'A' ? '➕ Criado'
                    : h.action === 'M' ? '✏️ Modificado'
                        : '🔀 Movido';
                report += `- ${action} em ${h.date.format('DD/MM HH:mm')}: ${h.message.substring(0, 80)}\n`;
            });
            if (m.gitHistory.length > 5) {
                report += `\n*...e mais ${m.gitHistory.length - 5} commits*\n`;
            }
            report += `\n</details>\n`;
        }

        report += `\n---\n\n`;
    });

    report += `
## 📝 Notas

- Este relatório usa timestamps do arquivo + histórico git para detectar atividade.
- Tasks com status \`done\` devem ser removidas da fila após registrar entregas no ClickUp/docs.
- Recomenda-se rodar \`npm run ai:validate-tasks\` para garantir consistência estrutural.

---

## 🔗 Referências

- [Tasks README](../tasks/README.md)
- [Lint Report](./lint-report.md)
- [Analyze Tasks Distribution](./tasks-distribution.md)

---

*Gerado por \`scripts/reports/tasks-movement-report.js\`*
`;

    return report;
}

function main() {
    console.log('📊 Gerando Relatório de Movimentações de Tasks...\n');

    ensureDirectory(REPORTS_DIR);

    const movements = getTaskMovements();
    const stats = analyzeMovements(movements);

    console.log(`✅ Coletadas ${movements.length} tasks`);
    console.log(`📈 ${stats.recent} movimentações nos últimos ${DAYS_TO_ANALYZE} dias\n`);

    const report = generateReport(movements, stats);

    fs.writeFileSync(OUTPUT_FILE, report);
    console.log(`✅ Relatório gerado em: ${OUTPUT_FILE}\n`);

    console.log('📊 Resumo:');
    Object.entries(stats.byStatus).forEach(([status, count]) => {
        console.log(`   ${statusLabel(status)}: ${count}`);
    });
}

main();
