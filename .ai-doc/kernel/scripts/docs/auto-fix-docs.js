import fs from 'fs';
import path from 'path';

const DOCS_ROOT = path.resolve(process.cwd(), '.ai-doc');

const DIRECTORY_TYPE_MAP = {
    'tasks': 'task-feature',
    'analysis': 'analysis-rfc',
    'contexts': 'context',
    'actions': 'action',
    'concepts': 'concept'
};

const HISTORY_SECTION = `
## 📜 Histórico de Alterações

| Data | Autor | Descrição |
| :--- | :--- | :--- |
| ${new Date().toISOString().split('T')[0]} | AI System | Padronização automática de estrutura e metadados. |
`;

const CONTEXT_SECTION = `
## 📝 Contexto

- Adicionado automaticamente para conformidade com o sistema de documentação.
- Necessita revisão humana para detalhamento.
`;

const ANALYSIS_SECTION = `
## 🔬 Análise Técnica

- Adicionado automaticamente para conformidade.
`;

const PLAN_SECTION = `
## 🛠 Plano de Implementação

- [ ] Revisar documento gerado automaticamente.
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
    return {
        raw: match[1],
        fullMatch: match[0]
    };
}

function fixFile(filePath, expectedType) {
    let content = fs.readFileSync(filePath, 'utf8');
    let modified = false;
    let fm = parseFrontmatter(content);

    // 1. Fix Frontmatter (Type)
    if (!fm) {
        content = `---\ntype: ${expectedType}\n---\n\n${content}`;
        modified = true;
        fm = parseFrontmatter(content); // Re-parse for next steps
    } else {
        const typeMatch = fm.raw.match(/^(type|template):\s*(.+)$/m);
        if (!typeMatch) {
            const newFmContent = `${fm.raw.trim()}\ntype: ${expectedType}`;
            content = content.replace(fm.fullMatch, `---\n${newFmContent}\n---`);
            modified = true;
        }
    }

    // 2. Fix History Section
    if (!/##\s*📜\s*Histórico de Alterações/i.test(content)) {
        content += `\n${HISTORY_SECTION}\n`;
        modified = true;
    }

    // 3. Fix Context (for Tasks and Analysis)
    if (['task-feature', 'analysis-rfc'].includes(expectedType)) {
        if (!/##.*(Contexto|Context|Cenário|Resumo|Descrição)/i.test(content)) {
            const matchH1 = content.match(/^#\s+.*$/m);
            if (matchH1) {
                const insertPos = matchH1.index + matchH1[0].length;
                content = content.slice(0, insertPos) + '\n\n' + CONTEXT_SECTION + content.slice(insertPos);
                modified = true;
            } else {
                // If no H1, insert after frontmatter
                const fmMatch = content.match(/^---\n[\s\S]*?\n---\n/);
                if (fmMatch) {
                    const insertPos = fmMatch[0].length;
                    content = content.slice(0, insertPos) + '\n' + CONTEXT_SECTION + content.slice(insertPos);
                    modified = true;
                }
            }
        }
    }

    // 4. Fix Analysis Section (for Analysis)
    if (expectedType === 'analysis-rfc') {
        if (!/##.*(Análise|Analysis|Investigação)/i.test(content)) {
             const regex = /(##\s*(Conclusão|Conclusion|Solução|Recomendação|Veredito|📜).*)/i;
             const match = content.match(regex);
             if (match) {
                 content = content.replace(regex, `${ANALYSIS_SECTION}\n\n$1`);
             } else {
                // Before history if exists
                if (content.includes('## 📜 Histórico de Alterações')) {
                    content = content.replace('## 📜 Histórico de Alterações', `${ANALYSIS_SECTION}\n\n## 📜 Histórico de Alterações`);
                } else {
                    content += `\n${ANALYSIS_SECTION}\n`;
                }
             }
             modified = true;
        }
    }

    // 5. Fix Plan Section (for Tasks)
    if (expectedType === 'task-feature') {
        if (!/##.*(Plano|Plan|Implementação)/i.test(content)) {
            const regex = /(##\s*(Dúvidas|Referencias|Referências|📜).*)/i;
            const match = content.match(regex);
             if (match) {
                 content = content.replace(regex, `${PLAN_SECTION}\n\n$1`);
             } else {
                 if (content.includes('## 📜 Histórico de Alterações')) {
                    content = content.replace('## 📜 Histórico de Alterações', `${PLAN_SECTION}\n\n## 📜 Histórico de Alterações`);
                } else {
                    content += `\n${PLAN_SECTION}\n`;
                }
             }
             modified = true;
        }
    }

    if (modified) {
        fs.writeFileSync(filePath, content, 'utf8');
        console.log(`✅ Fixed: ${path.basename(filePath)}`);
        return true;
    }
    return false;
}

function run() {
    console.log('🚀 Iniciando Auto-Fix da Documentação...');
    let totalFixed = 0;

    Object.entries(DIRECTORY_TYPE_MAP).forEach(([dirName, type]) => {
        const dirPath = path.join(DOCS_ROOT, dirName);
        const files = getFilesRecursively(dirPath);
        
        console.log(`📂 Processando ${dirName} (${files.length} arquivos)...`);
        
        files.forEach(file => {
            if (fixFile(file, type)) {
                totalFixed++;
            }
        });
    });

    console.log(`\n🎉 Processo concluído. Total de arquivos ajustados: ${totalFixed}`);
}

run();
