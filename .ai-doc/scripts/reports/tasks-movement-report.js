import fs from 'fs';
import path from 'path';
import dayjs from 'dayjs';
import { execSync } from 'child_process';

/**
 * Relatório de Movimentações de Tasks
 *
 * Rastreia criação, movimentação e conclusão de tasks para auditoria
 * e análise de produtividade do sistema Kanban.
 */

const TASKS_ROOT = path.resolve(process.cwd(), '.ai-doc/tasks');
const OUTPUT_FILE = path.resolve(process.cwd(), '.ai-doc/reports/tasks-movement-report.md');
const REPORTS_DIR = path.dirname(OUTPUT_FILE);

// Diretórios do Kanban
const KANBAN_DIRS = {
    'backlog': '55--backlog',
    'getNewTask': '22--get-a-new-task',
    'inDev': '33--in-dev',
    'done': '77--done',
    'coffeeBreak': '11--coffe-break'
};

// Configurações
const DEFAULT_LIMIT = 30; // Últimas N movimentações
const DAYS_TO_ANALYZE = 30; // Período de análise

function ensureDirectory(dir) {
    if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
    }
}

function getGitBranch() {
    try {
        return execSync('git branch --show-current').toString().trim();
    } catch (e) {
        return 'Unknown';
    }
}

function parseTaskFilename(filename) {
    // Extrai informações do nome do arquivo
    const patterns = {
        agent: /^(AI-[A-Z][A-Za-z0-9]+|DEV-[A-Z][A-Za-z0-9]+|AE--AI-[A-Z][A-Za-z0-9]+)/,
        date: /TASK-(\d{8})-/,
        slug: /TASK-\d{8}-(.+)\.md$/
    };

    const agentMatch = filename.match(patterns.agent);
    const dateMatch = filename.match(patterns.date);
    const slugMatch = filename.match(patterns.slug);

    return {
        agent: agentMatch ? agentMatch[1] : 'UNKNOWN',
        date: dateMatch ? dateMatch[1] : null,
        slug: slugMatch ? slugMatch[1].replace(/-/g, ' ') : filename.replace('.md', ''),
        isAE: filename.startsWith('AE--')
    };
}

function getTaskMovements() {
    const movements = [];

    // Coletar tasks de cada diretório
    Object.entries(KANBAN_DIRS).forEach(([stage, dirName]) => {
        const dirPath = path.join(TASKS_ROOT, dirName);
        if (!fs.existsSync(dirPath)) return;

        const files = fs.readdirSync(dirPath).filter(f => f.endsWith('.md') && f !== 'README.md');

        files.forEach(file => {
            const filePath = path.join(dirPath, file);
            const stats = fs.statSync(filePath);
            const parsed = parseTaskFilename(file);

            // Usar git log para rastrear movimentações
            let gitHistory = [];
            try {
                const gitLog = execSync(
                    `git log --follow --format="%H|%ai|%s" --name-status -- "${filePath}"`,
                    { encoding: 'utf8', cwd: process.cwd() }
                ).trim();

                if (gitLog) {
                    const lines = gitLog.split('\n');
                    let currentCommit = null;

                    lines.forEach(line => {
                        if (line.includes('|')) {
                            const [hash, date, message] = line.split('|');
                            currentCommit = { hash, date: dayjs(date), message };
                        } else if (line.startsWith('A\t') || line.startsWith('M\t') || line.startsWith('R')) {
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
            } catch (e) {
                // Arquivo não rastreado no git ainda
            }

            movements.push({
                filename: file,
                currentStage: stage,
                currentPath: filePath,
                agent: parsed.agent,
                taskDate: parsed.date ? dayjs(parsed.date, 'YYYYMMDD') : null,
                slug: parsed.slug,
                isAE: parsed.isAE,
                created: dayjs(stats.birthtime),
                modified: dayjs(stats.mtime),
                gitHistory
            });
        });
    });

    // Ordenar por data de modificação (mais recente primeiro)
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
        byStage: {},
        byAgent: {},
        aeCount: movements.filter(m => m.isAE).length,
        avgTimeInDev: 0
    };

    // Contar por estágio
    movements.forEach(m => {
        stats.byStage[m.currentStage] = (stats.byStage[m.currentStage] || 0) + 1;
        stats.byAgent[m.agent] = (stats.byAgent[m.agent] || 0) + 1;
    });

    return stats;
}

function generateReport(movements, stats) {
    const now = dayjs();

    let report = `---
type: report
generated: ${now.format('YYYY-MM-DD HH:mm:ss')}
---

# 📊 Relatório de Movimentações de Tasks

> **Gerado em**: ${now.format('DD/MM/YYYY HH:mm')}
> **Branch**: ${getGitBranch()}
> **Período analisado**: Últimos ${DAYS_TO_ANALYZE} dias

---

## 📈 Sumário Executivo

| Métrica | Valor |
| :--- | ---: |
| **Total de Tasks** | ${stats.total} |
| **Movimentações Recentes** | ${stats.recent} |
| **Tasks Done** | ${stats.byStage.done || 0} |
| **Tasks In Dev** | ${stats.byStage.inDev || 0} |
| **Tasks New** | ${stats.byStage.new || 0} |
| **AutoEvolutions (AE)** | ${stats.aeCount} |

---

## 🎯 Distribuição por Estágio

\`\`\`mermaid
pie title Tasks por Estágio
    "Done" : ${stats.byStage.done || 0}
    "In Dev" : ${stats.byStage.inDev || 0}
    "New" : ${stats.byStage.new || 0}
    "Coffee Break" : ${stats.byStage.coffeeBreak || 0}
\`\`\`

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

    report += `\n---

## 🔄 Últimas ${Math.min(DEFAULT_LIMIT, movements.length)} Movimentações

`;

    movements.slice(0, DEFAULT_LIMIT).forEach((m, idx) => {
        const stageEmoji = {
            done: '✅',
            inDev: '🚧',
            new: '📝',
            coffeeBreak: '🍞'
        }[m.currentStage] || '❓';

        const aeTag = m.isAE ? ' `[AE]`' : '';
        const daysAgo = now.diff(m.modified, 'day');
        const timeAgo = daysAgo === 0 ? 'hoje' : daysAgo === 1 ? 'ontem' : `${daysAgo}d atrás`;

        report += `### ${idx + 1}. ${stageEmoji} ${m.slug}${aeTag}

- **Agente**: ${m.agent}
- **Estágio**: ${m.currentStage}
- **Última modificação**: ${m.modified.format('DD/MM/YYYY HH:mm')} (${timeAgo})
- **Criado em**: ${m.created.format('DD/MM/YYYY HH:mm')}
- **Arquivo**: \`${m.filename}\`

`;

        if (m.gitHistory.length > 0) {
            report += `<details>\n<summary>📜 Histórico Git (${m.gitHistory.length} commits)</summary>\n\n`;
            m.gitHistory.slice(0, 5).forEach(h => {
                const action = h.action === 'A' ? '➕ Criado' : h.action === 'M' ? '✏️ Modificado' : '🔀 Movido';
                report += `- ${action} em ${h.date.format('DD/MM HH:mm')}: ${h.message.substring(0, 60)}...\n`;
            });
            if (m.gitHistory.length > 5) {
                report += `\n*...e mais ${m.gitHistory.length - 5} commits*\n`;
            }
            report += `\n</details>\n\n`;
        }

        report += `---\n\n`;
    });

    report += `
## 📝 Notas

- Este relatório rastreia movimentações de tasks através do sistema Kanban.
- Movimentações são detectadas via timestamps de arquivos e histórico git.
- Para análise mais profunda, consulte o dashboard principal.

---

## 🔗 Referências

- [Dashboard Principal](./dashboard-report.md)
- [Tasks README](../tasks/README.md)
- [Lint Report](./lint-report.md)

---

*Relatório gerado automaticamente por \`scripts/reports/tasks-movement-report.js\`*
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

    // Exibir resumo no console
    console.log('📊 Resumo:');
    console.log(`   Done: ${stats.byStage.done || 0}`);
    console.log(`   In Dev: ${stats.byStage.inDev || 0}`);
    console.log(`   New: ${stats.byStage.new || 0}`);
    console.log(`   AE: ${stats.aeCount}\n`);
}

main();
