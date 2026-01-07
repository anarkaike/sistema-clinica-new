import fs from 'fs';
import path from 'path';
import dayjs from 'dayjs';
import { execSync } from 'child_process';

const DOCS_ROOT = path.resolve(process.cwd(), '.ai-doc');
const TEMPLATE_FILE = path.resolve(process.cwd(), '.ai-doc/ai-modules/___reports/templates/tmp--reports--generic.md');
const OUTPUT_FILE = path.resolve(process.cwd(), '.ai-doc/data/reports/lint-report.md');
const REPORTS_DIR = path.dirname(OUTPUT_FILE);
const CONFIG_FILE = path.resolve(process.cwd(), '.ai-doc/data/memory/system-config.json');
const KERNEL_INSTRUCTIONS_FILE = path.resolve(process.cwd(), '.ai-doc/ai-instructions.md');
const MAX_INSTRUCTIONS_BYTES = 5 * 1024; // 5 KB hard limit for hub file

// Regras de validação Base
const BASE_RULES = {
    'task': [
        {
            id: 'T001',
            name: 'Metadado de Status',
            desc: 'Deve conter linha "Status: ..."',
            check: content => /Status:\s*(\S+|\[.*?\])/i.test(content),
            level: 'error'
        },
        {
            id: 'T002',
            name: 'Seção de Contexto',
            desc: 'Deve ter seção "## Contexto" ou similar',
            check: content => /##.*(Contexto|Context|Cenário|Resumo|Descrição)/i.test(content),
            level: 'warning'
        },
        {
            id: 'T003',
            name: 'Objetivo Definido',
            desc: 'Deve ter seção de Objetivo/Goal/Descrição',
            check: content => /##.*(Objetivo|Goal|Descrição|Propósito)/i.test(content),
            level: 'error'
        },
        {
            id: 'T004',
            name: 'Plano de Implementação',
            desc: 'Deve ter seção de Plano/Plan/Implementação',
            check: content => /##.*(Plano|Plan|Implementação)/i.test(content),
            level: 'warning'
        }
    ],
    'analysis': [
        {
            id: 'A001',
            name: 'Seção de Contexto',
            desc: 'Deve explicar o cenário atual',
            check: content => /##.*(Contexto|Context|Cenário)/i.test(content),
            level: 'error'
        },
        {
            id: 'A002',
            name: 'Análise Profunda',
            desc: 'Deve conter a análise técnica',
            check: content => /##.*(Análise|Analysis|Investigação)/i.test(content),
            level: 'error'
        },
        {
            id: 'A003',
            name: 'Conclusão',
            desc: 'Deve conter conclusões ou recomendações',
            check: content => /##.*(Conclusão|Conclusion|Solução|Recomendação|Veredito)/i.test(content),
            level: 'warning'
        }
    ],
    'common': [
        {
            id: 'G001',
            name: 'Definição de Template',
            desc: 'O arquivo deve definir o tipo de template usado (metadata "type" ou "template")',
            check: (content, fm) => fm && (fm.type || fm.template),
            level: 'error'
        },
        {
            id: 'G002',
            name: 'Histórico de Alterações',
            desc: 'Deve conter seção "## 📜 Histórico de Alterações"',
            check: content => /##\s*📜\s*Histórico de Alterações/i.test(content),
            level: 'error'
        }
    ]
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

function loadConfig() {
    if (fs.existsSync(CONFIG_FILE)) {
        return JSON.parse(fs.readFileSync(CONFIG_FILE, 'utf8'));
    }
    return { reports: { lint: { sections: {}, rules: {} } } };
}

function parseFrontmatter(content) {
    const match = content.match(/^---\n([\s\S]*?)\n---/);
    if (!match) return null;
    const fm = {};
    match[1].split('\n').forEach(line => {
        const parts = line.split(':');
        if (parts.length >= 2) {
            const key = parts[0].trim();
            const value = parts.slice(1).join(':').trim();
            fm[key] = value;
        }
    });
    return fm;
}

function lintKernelInstructions() {
    const result = {
        filePath: KERNEL_INSTRUCTIONS_FILE,
        filename: path.basename(KERNEL_INSTRUCTIONS_FILE),
        violations: [],
        type: 'kernel-instructions'
    };

    if (!fs.existsSync(KERNEL_INSTRUCTIONS_FILE)) {
        result.violations.push({
            ruleId: 'K001',
            name: 'Arquivo obrigatório',
            level: 'error',
            desc: 'O arquivo `.ai-doc/ai-instructions.md` precisa existir após o build.'
        });
        return result;
    }

    const stats = fs.statSync(KERNEL_INSTRUCTIONS_FILE);
    const content = fs.readFileSync(KERNEL_INSTRUCTIONS_FILE, 'utf8');

    if (stats.size > MAX_INSTRUCTIONS_BYTES) {
        result.violations.push({
            ruleId: 'K002',
            name: 'Tamanho máximo excedido',
            level: 'error',
            desc: `O arquivo deve ter no máximo 5 KB (atual: ${(stats.size / 1024).toFixed(2)} KB).`
        });
    }

    const REQUIRED_SECTIONS = [
        { id: 'K003', name: 'Índice Rápido', desc: 'Precisa conter a seção "## 🧭 Índice Rápido".', pattern: /##\s*🧭\s*Índice Rápido/i },
        { id: 'K004', name: 'Protocolos Vitais', desc: 'Precisa conter a seção "## 🚨 Protocolos Vitais".', pattern: /##\s*🚨\s*Protocolos Vitais/i },
        { id: 'K005', name: 'Blocos Essenciais', desc: 'Precisa conter a seção "## 🧱 Blocos Essenciais".', pattern: /##\s*🧱\s*Blocos Essenciais/i },
        { id: 'K006', name: 'Catálogo do Sistema', desc: 'Precisa conter a seção "## 🧰 Catálogo".', pattern: /##\s*🧰\s*Catálogo/i },
        { id: 'K007', name: 'Referências por Módulo', desc: 'Precisa conter a seção "## 🔗 Referências por Módulo".', pattern: /##\s*🔗\s*Referências por Módulo/i },
        { id: 'K008', name: 'Workflows dinâmicos', desc: 'Precisa manter o placeholder `<!-- DYNAMIC_WORKFLOWS -->` para injeção automática.', predicate: content => content.includes('<!-- DYNAMIC_WORKFLOWS -->') },
        { id: 'K009', name: 'Assinatura de build', desc: 'Precisa indicar que foi gerado pelo compilador (linha "*Generated by AI Kernel Compiler ...*").', pattern: /\*Generated by AI Kernel Compiler/i }
    ];

    REQUIRED_SECTIONS.forEach(rule => {
        const isValid = rule.pattern ? rule.pattern.test(content) : rule.predicate(content);
        if (!isValid) {
            result.violations.push({
                ruleId: rule.id,
                name: rule.name,
                level: 'error',
                desc: rule.desc
            });
        }
    });

    return result;
}

function lintFile(filePath, defaultConfigRules) {
    const content = fs.readFileSync(filePath, 'utf8');
    const fm = parseFrontmatter(content);
    const violations = [];

    // Determine type from frontmatter or fallback
    let type = 'unknown';
    if (fm && (fm.type || fm.template)) {
        type = fm.type || fm.template;
    } else {
        // Fallback logic for migration
        if (filePath.includes('/tasks/')) type = 'task-feature';
        else if (filePath.includes('/analysis/')) type = 'analysis-rfc';
        else if (filePath.includes('/contexts/')) type = 'context';
        else if (filePath.includes('/actions/')) type = 'action';
        else if (filePath.includes('/concepts/')) type = 'concept';
    }

    // Always check G001 (Template Definition)
    const commonRules = BASE_RULES['common'];
    commonRules.forEach(rule => {
        if (!rule.check(content, fm)) {
            violations.push({
                ruleId: rule.id,
                name: rule.name,
                level: rule.level,
                desc: rule.desc
            });
        }
    });

    // Get active rules for this type from config
    const templateRulesIds = defaultConfigRules.templates?.[type] || [];

    // Map IDs to actual rule objects from BASE_RULES
    // We search in all categories because config just lists IDs
    const typeRules = [];
    templateRulesIds.forEach(id => {
        // Find rule definition in BASE_RULES
        let found = null;
        Object.values(BASE_RULES).forEach(category => {
            const r = category.find(r => r.id === id);
            if (r) found = r;
        });
        if (found) typeRules.push(found);
    });

    // Apply specific rules
    typeRules.forEach(rule => {
        // Skip if rule is inactive in config (global override)
        if (defaultConfigRules.rules?.[rule.id]?.active === false) return;

        if (!rule.check(content, fm)) {
            violations.push({
                ruleId: rule.id,
                name: rule.name,
                level: rule.level,
                desc: rule.desc
            });
        }
    });

    return {
        filePath,
        filename: path.basename(filePath),
        violations,
        type
    };
}

function generateLintReport() {
    console.log('🔍 Iniciando Linter de Documentação (Template-Aware)...');
    ensureDirectory(REPORTS_DIR);

    // Run structural validation first
    console.log('🏗️  Validando estrutura de tasks/...');
    try {
        execSync('node .ai-doc/kernel/scripts/docs/validate-tasks-structure.js', {
            stdio: 'inherit',
            cwd: process.cwd()
        });
    } catch (e) {
        console.warn('⚠️  Validação estrutural falhou. Continuando com lint de conteúdo...\n');
    }

    const config = loadConfig();
    const lintConfig = config.reports?.lint || {};
    const sections = lintConfig.sections || {};

    // Scan all relevant directories
    const scanDirs = [
        path.join(DOCS_ROOT, 'data/tasks'),
        path.join(DOCS_ROOT, 'data/analysis'),
        path.join(DOCS_ROOT, 'data/scrum')
    ];

    let allResults = [];
    let errorCount = 0;
    let warningCount = 0;
    let totalFiles = 0;

    scanDirs.forEach(dir => {
        const files = getFilesRecursively(dir);
        totalFiles += files.length;
        files.forEach(file => {
            const result = lintFile(file, lintConfig);
            if (result.violations.length > 0) {
                allResults.push(result);
                result.violations.forEach(v => {
                    if (v.level === 'error') errorCount++;
                    if (v.level === 'warning') warningCount++;
                });
            }
        });
    });

    const kernelInstructionsResult = lintKernelInstructions();
    if (kernelInstructionsResult) {
        totalFiles += 1;
        if (kernelInstructionsResult.violations.length > 0) {
            allResults.push(kernelInstructionsResult);
            kernelInstructionsResult.violations.forEach(v => {
                if (v.level === 'error') errorCount++;
                if (v.level === 'warning') warningCount++;
            });
        }
    }

    // Sort by severity
    allResults.sort((a, b) => {
        const aErrors = a.violations.filter(v => v.level === 'error').length;
        const bErrors = b.violations.filter(v => v.level === 'error').length;
        return bErrors - aErrors;
    });

    // 1. Executive Summary
    let summary = '';
    if (sections.executive_summary?.active) {
        summary = `| Arquivos Analisados | Com Problemas | 🔴 Erros | 🟡 Avisos |\n`;
        summary += `| :---: | :---: | :---: | :---: |\n`;
        summary += `| **${totalFiles}** | **${allResults.length}** | **${errorCount}** | **${warningCount}** |\n`;
    }

    // 2. Charts
    let charts = '';
    if (sections.charts?.active) {
        const cleanFiles = totalFiles - allResults.length;
        charts = `### 🎯 Taxa de Conformidade\n\n`;
        charts += `\`\`\`mermaid\n`;
        charts += `pie title Qualidade dos Docs\n`;
        charts += `    "Conforme" : ${cleanFiles}\n`;
        charts += `    "Com Violações" : ${allResults.length}\n`;
        charts += `\`\`\`\n\n`;
    }

    // 3. Details
    let details = '';
    if (sections.detailed_content?.active) {
        details = `### 🚨 Top 20 Arquivos Críticos\n\n`;
        allResults.slice(0, 20).forEach(res => {
            const relativePath = path.relative(DOCS_ROOT, res.filePath);
            const errors = res.violations.filter(v => v.level === 'error');
            const warnings = res.violations.filter(v => v.level === 'warning');

            const icon = errors.length > 0 ? '🔴' : '🟡';

            details += `<details>\n<summary>${icon} <b>${res.filename}</b> [${res.type}] (${errors.length} E, ${warnings.length} A)</summary>\n\n`;
            details += `*Local: \`${relativePath}\`*\n\n`;

            if (errors.length > 0) {
                details += `**Erros:**\n`;
                errors.forEach(v => details += `- [${v.ruleId}] **${v.name}**: ${v.desc}\n`);
                details += `\n`;
            }

            if (warnings.length > 0) {
                details += `**Avisos:**\n`;
                warnings.forEach(v => details += `- [${v.ruleId}] **${v.name}**: ${v.desc}\n`);
                details += `\n`;
            }
            details += `</details>\n\n`;
        });

        if (allResults.length > 20) {
            details += `\n> *...e mais ${allResults.length - 20} arquivos com problemas menores.*\n`;
        }
    }

    // 4. Alerts
    let alerts = '';
    if (sections.alerts?.active) {
        if (errorCount > 0) {
            alerts += `> 🔴 **AÇÃO NECESSÁRIA**: Foram encontrados ${errorCount} erros críticos. Verifique se os arquivos possuem o metadado \`type\` definido.\n\n`;
        } else if (warningCount > 0) {
            alerts += `> 🟡 **ATENÇÃO**: Existem ${warningCount} avisos de melhoria.\n\n`;
        } else {
            alerts += `> ✅ **SUCESSO**: A documentação está impecável!\n\n`;
        }
    }

    // Fill Template
    if (fs.existsSync(TEMPLATE_FILE)) {
        let report = fs.readFileSync(TEMPLATE_FILE, 'utf8');
        report = report
            .replace('{{REPORT_TITLE}}', 'Relatório de Qualidade da Documentação')
            .replace('{{GENERATOR_SCRIPT}}', 'scripts/lint-docs.js')
            .replace('{{DATE_TIME}}', dayjs().format('YYYY-MM-DD HH:mm:ss'))
            .replace('{{EXECUTOR}}', process.env.USER || 'AI Agent')
            .replace('{{CURRENT_BRANCH}}', getGitBranch())
            .replace('{{ACTIVE_TASKS_COUNT}}', 'N/A')
            .replace('{{ENVIRONMENT_INFO}}', process.platform)
            .replace('{{CONTEXT_ALERTS}}', alerts || '> *Nenhum alerta ativo.*')
            .replace('{{EXECUTIVE_SUMMARY}}', summary || '> *Seção desativada.*')
            .replace('{{MERMAID_CHARTS}}', charts || '> *Gráficos desativados.*')
            .replace('{{DETAILED_CONTENT}}', details || '> *Detalhamento desativado.*')
            .replace('{{RAW_LOGS}}', JSON.stringify({ summary: { errorCount, warningCount }, topViolations: allResults.slice(0, 5) }, null, 2));

        fs.writeFileSync(OUTPUT_FILE, report);
        console.log(`✅ Relatório de Lint gerado em: ${OUTPUT_FILE}`);
    } else {
        console.error('Template não encontrado.');
    }
}

generateLintReport();
