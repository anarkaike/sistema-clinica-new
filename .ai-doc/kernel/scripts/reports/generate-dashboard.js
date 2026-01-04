import fs from 'fs';
import path from 'path';
import dayjs from 'dayjs';
import { execSync } from 'child_process';

const TASKS_ROOT = path.resolve(process.cwd(), '.ai-doc/tasks');
const TEMPLATE_FILE = path.resolve(process.cwd(), '.ai-doc/templates/TPL--REPORT--dashboard.md');
const OUTPUT_FILE = path.resolve(process.cwd(), '.ai-doc/reports/dashboard-report.md');
const PUBLIC_OUTPUT_FILE = path.resolve(process.cwd(), 'docs/99--metrics/dashboard.md');
const REPORTS_DIR = path.dirname(OUTPUT_FILE);
const PUBLIC_REPORTS_DIR = path.dirname(PUBLIC_OUTPUT_FILE);
const CONFIG_FILE = path.resolve(process.cwd(), '.ai-doc/memory/system-config.json');

// Configuração de pastas de status
const STATUS_DIRS = {
    'Backlog': ['55--backlog', '55--new', '55-new'],
    'Get New Task': ['22--get-a-new-task'],
    'In Progress': ['33--in-dev'],
    'Done': ['77--done'],
    'Discussion': ['11--coffe-break'],
    'Blocked': ['blocked', 'impediments']
};

function ensureDirectory(dir) {
    if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
    }
}

function getGitBranch() {
    try {
        return execSync('git branch --show-current').toString().trim();
    } catch (e) {
        return 'Unknown (Git error)';
    }
}

function getFilesRecursively(dir) {
    let results = [];
    if (!fs.existsSync(dir)) return results;

    const list = fs.readdirSync(dir);
    list.forEach(file => {
        const filePath = path.join(dir, file);
        const stat = fs.statSync(filePath);
        if (stat && stat.isDirectory()) {
            results = results.concat(getFilesRecursively(filePath));
        } else {
            if (file.endsWith('.md') && file !== 'README.md') {
                results.push(filePath);
            }
        }
    });
    return results;
}

function parseTaskFile(filePath) {
    const filename = path.basename(filePath);
    const content = fs.readFileSync(filePath, 'utf8');
    const stat = fs.statSync(filePath);

    let persona = 'UNKNOWN';
    let dateStr = null;

    // MELHORIA: Detectar múltiplos padrões de persona
    const patterns = [
        /^AI-([A-Z]+)--/,           // AI-NOME--
        /^DEV-([A-Z]+)--/,          // DEV-NOME--
        /^AE--AI-([A-Z]+)--/,       // AE--AI-NOME--
        /^([A-Z]+)-([A-Z]+)--/,     // NOME-SOBRENOME--
        /^([A-Z]+)--/               // NOME--
    ];

    for (const pattern of patterns) {
        const personaMatch = filename.match(pattern);
        if (personaMatch) {
            persona = personaMatch[1];
            break;
        }
    }

    // Fallback: buscar persona no conteúdo do arquivo
    if (persona === 'UNKNOWN') {
        const contentPatterns = [
            /(?:author|agent|persona|responsável|assigned):\s*([A-Za-z-]+)/i,
            /AI-([A-Z]+)/i,
            /DEV-([A-Z]+)/i
        ];

        for (const pattern of contentPatterns) {
            const contentMatch = content.match(pattern);
            if (contentMatch) {
                persona = contentMatch[1].toUpperCase().replace(/[^A-Z]/g, '');
                break;
            }
        }
    }

    const dateMatch = filename.match(/TASK-(\d{8})-/);
    if (dateMatch) {
        dateStr = dateMatch[1];
    }

    const parentDir = path.basename(path.dirname(filePath));
    const grandParentDir = path.basename(path.dirname(path.dirname(filePath)));

    let status = 'Unknown';
    const checkDir = (dirName) => {
        for (const [key, dirs] of Object.entries(STATUS_DIRS)) {
            if (dirs.includes(dirName)) return key;
        }
        return null;
    };

    status = checkDir(parentDir) || checkDir(grandParentDir) || 'Unknown';

    return {
        filename,
        path: filePath,
        persona,
        createdDate: dateStr ? dayjs(dateStr, 'YYYYMMDD') : dayjs(stat.birthtime),
        updatedDate: dayjs(stat.mtime),
        status,
        title: filename.replace(/^AI-[A-Z]+--TASK-\d{8}-/, '').replace(/^TASK-\d{8}-/, '').replace(/-/g, ' ').replace('.md', '')
    };
}

function loadConfig() {
    if (fs.existsSync(CONFIG_FILE)) {
        return JSON.parse(fs.readFileSync(CONFIG_FILE, 'utf8'));
    }
    return { reports: { dashboard: { sections: {}, charts: {}, alerts: {} } } };
}

function generateDashboard() {
    console.log('📊 Iniciando geração de Dashboard com Template Rico...');
    ensureDirectory(REPORTS_DIR);
    ensureDirectory(PUBLIC_REPORTS_DIR);

    const config = loadConfig();
    const dashConfig = config.reports?.dashboard || {};
    const sections = dashConfig.sections || {};
    const chartConfig = dashConfig.charts || {};
    const alertConfig = dashConfig.alerts || {};

    if (!fs.existsSync(TEMPLATE_FILE)) {
        console.error('❌ Template não encontrado:', TEMPLATE_FILE);
        // Fallback or create default template could be here, but let's fail gracefully or check before calling
    }

    const allFiles = getFilesRecursively(TASKS_ROOT);
    const tasks = allFiles.map(parseTaskFile);

    // Métricas
    const totalTasks = tasks.length;
    const byStatus = {
        'Backlog': tasks.filter(t => t.status === 'Backlog').length,
        'In Progress': tasks.filter(t => t.status === 'In Progress').length,
        'Done': tasks.filter(t => t.status === 'Done').length,
        'Unknown': tasks.filter(t => t.status === 'Unknown').length
    };

    const byPersona = {};
    tasks.forEach(t => {
        byPersona[t.persona] = (byPersona[t.persona] || 0) + 1;
    });

    // MELHORIA: Calcular e exibir taxa de detecção de persona
    const unknownCount = byPersona['UNKNOWN'] || 0;
    const detectionRate = ((totalTasks - unknownCount) / totalTasks * 100).toFixed(1);
    console.log(`📊 Taxa de detecção de persona: ${detectionRate}% (${totalTasks - unknownCount}/${totalTasks})`);

    const last7Days = [];
    for (let i = 6; i >= 0; i--) {
        last7Days.push(dayjs().subtract(i, 'day').format('YYYY-MM-DD'));
    }
    const doneTasks = tasks.filter(t => t.status === 'Done');
    
    // CORREÇÃO: Usar data de conclusão (updatedDate quando movida para done)
    // em vez de data de criação para velocity chart
    const velocityData = last7Days.map(date => {
        const count = doneTasks.filter(t => {
            // Verificar se a task foi movida para done nesta data
            // Usar updatedDate como proxy para data de conclusão
            return t.updatedDate.format('YYYY-MM-DD') === date;
        }).length;
        return { date, count };
    });

    // Construção dos Blocos do Template

    // 1. Executive Summary
    let summary = '';
    if (sections.executive_summary?.active) {
        summary = `| Total Tasks | ✅ Done | 🚧 In Progress | 📅 Backlog | ❓ Unknown |\n`;
        summary += `| :---: | :---: | :---: | :---: | :---: |\n`;
        summary += `| **${totalTasks}** | **${byStatus['Done']}** | **${byStatus['In Progress']}** | **${byStatus['Backlog']}** | ${byStatus['Unknown']} |\n`;
    }

    // 2. Charts
    let charts = '';
    if (sections.charts?.active) {
        if (chartConfig.status_distribution?.active) {
            charts += `### 🍰 Distribuição de Status\n\n`;
            charts += `\`\`\`mermaid\n`;
            charts += `pie title Status das Tasks\n`;
            Object.entries(byStatus).forEach(([status, count]) => {
                if (count > 0) charts += `    "${status}" : ${count}\n`;
            });
            charts += `\`\`\`\n\n`;
        }

        if (chartConfig.workload_by_persona?.active) {
            charts += `### 🤖 Workload por Persona\n\n`;
            charts += `\`\`\`mermaid\n`;
            charts += `pie title Tasks por Persona\n`;
            Object.entries(byPersona).forEach(([persona, count]) => {
                if (count > 0) charts += `    "${persona}" : ${count}\n`;
            });
            charts += `\`\`\`\n\n`;
        }

        if (chartConfig.velocity?.active) {
            charts += `### 🚀 Velocity (Últimos 7 dias)\n\n`;
            charts += `\`\`\`mermaid\n`;
            charts += `xychart-beta\n`;
            charts += `    title "Tasks Entregues (Done)"\n`;
            charts += `    x-axis [${velocityData.map(d => d.date.substring(5)).join(", ")}]\n`;
            charts += `    y-axis "Tasks"\n`;
            charts += `    bar [${velocityData.map(d => d.count).join(", ")}]\n`;
            charts += `\`\`\`\n`;
        }
    }

    // 3. Detailed Content
    let details = '';
    if (sections.detailed_content?.active) {
        details = `### 🏆 Últimas 10 Entregas\n\n`;
        const lastDone = doneTasks.sort((a, b) => b.updatedDate.unix() - a.updatedDate.unix()).slice(0, 10);

        if (lastDone.length > 0) {
            details += `| Data | Persona | Tarefa |\n`;
            details += `| :--- | :--- | :--- |\n`;
            lastDone.forEach(t => {
                details += `| ${t.updatedDate.format('DD/MM/YYYY')} | **${t.persona}** | ${t.title} |\n`;
            });
        } else {
            details += `*Nenhuma tarefa concluída encontrada ainda.*\n`;
        }
    }

    // 4. Alerts
    let alerts = '';
    if (sections.alerts?.active) {
        if (alertConfig.bottleneck?.active) {
            const threshold = alertConfig.bottleneck.threshold || 20;
            if (byStatus['In Progress'] > threshold) {
                alerts += `> ⚠️ **ALERTA DE GARGALO**: Há ${byStatus['In Progress']} tarefas em progresso (Limiar: ${threshold}). Considere focar em terminar antes de começar novas.\n\n`;
            }
        }
        if (alertConfig.organization?.active) {
            if (byStatus['Unknown'] > 0) {
                alerts += `> ⚠️ **ALERTA DE ORGANIZAÇÃO**: Há ${byStatus['Unknown']} tarefas em pastas desconhecidas ou fora de padrão.\n\n`;
            }
        }
    }

    // Read and Fill Template
    if (fs.existsSync(TEMPLATE_FILE)) {
        let report = fs.readFileSync(TEMPLATE_FILE, 'utf8');
        report = report
            .replace('{{REPORT_TITLE}}', 'Dashboard de Métricas do Projeto')
            .replace('{{GENERATOR_SCRIPT}}', 'scripts/generate-dashboard.js')
            .replace('{{DATE_TIME}}', dayjs().format('YYYY-MM-DD HH:mm:ss'))
            .replace('{{EXECUTOR}}', process.env.USER || 'AI Agent')
            .replace('{{CURRENT_BRANCH}}', getGitBranch())
            .replace('{{ACTIVE_TASKS_COUNT}}', byStatus['In Progress'])
            .replace('{{ENVIRONMENT_INFO}}', process.platform)
            .replace('{{CONTEXT_ALERTS}}', alerts || '> *Nenhum alerta ativo no momento.*')
            .replace('{{EXECUTIVE_SUMMARY}}', summary || '> *Seção desativada na configuração.*')
            .replace('{{MERMAID_CHARTS}}', charts || '> *Gráficos desativados na configuração.*')
            .replace('{{DETAILED_CONTENT}}', details || '> *Detalhamento desativado na configuração.*')
            .replace('{{RAW_LOGS}}', JSON.stringify({ byStatus, byPersona, velocity: velocityData }, null, 2));

        fs.writeFileSync(OUTPUT_FILE, report);
        fs.writeFileSync(PUBLIC_OUTPUT_FILE, report);
        console.log(`✅ Dashboard gerado com sucesso em: ${OUTPUT_FILE}`);
        console.log(`✅ Cópia pública gerada em: ${PUBLIC_OUTPUT_FILE}`);
    } else {
        console.error('❌ Não foi possível gerar o dashboard pois o template não existe.');
    }
}

generateDashboard();
