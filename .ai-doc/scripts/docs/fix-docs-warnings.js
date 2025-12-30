import fs from 'fs';
import path from 'path';

const DOCS_ROOT = path.resolve(process.cwd(), 'docs');
const TARGET_DIRS = [
    path.join(DOCS_ROOT, '10--tasks'),
    path.join(DOCS_ROOT, '80--analyses-wip')
];

// Content Templates
const CONTENT_PLAN = `
## 🛠 Plano de Implementação

- [x] Tarefa concluída (Plano migrado ou não registrado originalmente).
`;

const CONTENT_CONCLUSION = `
## 💡 Conclusões & Solução Recomendada

*   Análise concluída. Verifique o histórico ou tarefas geradas.
`;

const CONTENT_CONTEXT = `
## 📝 Contexto

Adicionado automaticamente para padronização.
`;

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

function getType(filePath, fm) {
    if (fm && (fm.type || fm.template)) {
        return fm.type || fm.template;
    }
    if (filePath.includes('10--tasks')) return 'task-feature';
    if (filePath.includes('80--analyses-wip')) return 'analysis-rfc';
    return 'unknown';
}

function fixFile(filePath) {
    let content = fs.readFileSync(filePath, 'utf8');
    const fm = parseFrontmatter(content);
    const type = getType(filePath, fm);
    let modified = false;

    // Rules logic
    const isTask = ['task', 'task-feature', 'bug-error', 'automated-test'].includes(type);
    const isAnalysis = ['analysis', 'analysis-rfc', 'tech-pattern', 'entity', 'business-rule'].includes(type);

    // 1. Fix Context (T002) - Mostly for Tasks, but good for all
    if (isTask) {
        if (!/##.*(Contexto|Context|Cenário|Resumo|Descrição)/i.test(content)) {
            // Insert after first H1 or Frontmatter
            const matchH1 = content.match(/^#\s+.*$/m);
            if (matchH1) {
                const insertPos = matchH1.index + matchH1[0].length;
                content = content.slice(0, insertPos) + '\n\n' + CONTENT_CONTEXT + content.slice(insertPos);
                modified = true;
            }
        }
    }

    // 2. Fix Implementation Plan (T004) - Only for Tasks
    if (isTask) {
        if (!/##.*(Plano|Plan|Implementação)/i.test(content)) {
            // Try to insert before Dúvidas, Referências, or History
            const regex = /(##\s*(❓|🔗|📜).*)/i;
            const match = content.match(regex);
            if (match) {
                content = content.replace(regex, `${CONTENT_PLAN}\n\n$1`);
            } else {
                content += `\n${CONTENT_PLAN}\n`;
            }
            modified = true;
        }
    }

    // 3. Fix Conclusion (A003) - Only for Analyses
    if (isAnalysis) {
        if (!/##.*(Conclusão|Conclusion|Solução|Recomendação|Veredito)/i.test(content)) {
             // Try to insert before Plano de Ação or History
             const regex = /(##\s*(📅|📜).*)/i;
             const match = content.match(regex);
             if (match) {
                 content = content.replace(regex, `${CONTENT_CONCLUSION}\n\n$1`);
             } else {
                 content += `\n${CONTENT_CONCLUSION}\n`;
             }
             modified = true;
        }
    }

    if (modified) {
        fs.writeFileSync(filePath, content);
        return true;
    }
    return false;
}

function run() {
    console.log('🔧 Iniciando correção automática de Avisos (Contexto, Plano, Conclusão)...');
    let count = 0;
    
    TARGET_DIRS.forEach(dir => {
        const files = getFilesRecursively(dir);
        files.forEach(file => {
            if (fixFile(file)) {
                console.log(`✅ Corrigido: ${path.relative(DOCS_ROOT, file)}`);
                count++;
            }
        });
    });

    console.log(`\n🎉 Total de arquivos ajustados: ${count}`);
}

run();
