import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import readline from 'readline';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PROJECT_ROOT = path.resolve(__dirname, '../../../');
const AI_DOC_ROOT = path.join(PROJECT_ROOT, '.ai-doc');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

const question = (query) => new Promise((resolve) => rl.question(query, resolve));

async function initProject() {
    console.log('🚀 Inicializando configuração do .ai-doc para o novo projeto...\n');

    // 1. Obter nome do projeto
    const currentDirName = path.basename(PROJECT_ROOT);
    const projectNameInput = await question(`📝 Nome do Projeto [${currentDirName}]: `);
    const projectName = projectNameInput.trim() || currentDirName;

    // 2. Obter descrição
    const projectDesc = await question('📝 Descrição curta do projeto: ');

    console.log('\n🔄 Aplicando configurações...');

    try {
        // 3. Atualizar project-state.json (fonte de verdade do estado do projeto)
        const projectStatePath = path.join(AI_DOC_ROOT, 'data/memory/project-state.json');
        if (fs.existsSync(projectStatePath)) {
            const projectState = JSON.parse(fs.readFileSync(projectStatePath, 'utf8'));

            projectState.project_name = projectName;
            projectState.description = projectDesc;
            projectState.last_updated = new Date().toISOString().split('T')[0];

            fs.writeFileSync(projectStatePath, JSON.stringify(projectState, null, 2));
            console.log('✅ project-state.json atualizado.');
        } else {
            console.warn('⚠️ project-state.json não encontrado.');
        }

        // 3.1 Atualizar active-state.json (cache de contexto) se existir
        const activeStatePath = path.join(AI_DOC_ROOT, 'data/analysis/active-state.json');
        if (fs.existsSync(activeStatePath)) {
            const activeState = JSON.parse(fs.readFileSync(activeStatePath, 'utf8'));
            activeState.project_name = projectName;
            activeState.last_updated = new Date().toISOString().split('T')[0];
            fs.writeFileSync(activeStatePath, JSON.stringify(activeState, null, 2));
            console.log('✅ active-state.json atualizado.');
        }

        // 4. Substituir placeholders em READMEs e outros arquivos
        console.log('📝 Atualizando documentação (READMEs)...');
        updatePlaceholders(AI_DOC_ROOT, projectName);

        console.log('\n✨ Inicialização concluída com sucesso!');
        console.log(`📂 Projeto: ${projectName}`);

    } catch (error) {
        console.error('❌ Erro durante a inicialização:', error);
    } finally {
        rl.close();
    }
}

function updatePlaceholders(dir, projectName) {
    const files = fs.readdirSync(dir);

    files.forEach(file => {
        const filePath = path.join(dir, file);
        const stat = fs.statSync(filePath);

        if (stat.isDirectory()) {
            if (file !== 'node_modules' && file !== '.git') {
                updatePlaceholders(filePath, projectName);
            }
        } else if (file.endsWith('.md') || file.endsWith('.json')) {
            // Ignora arquivos de estado para evitar loop ou reescrita desnecessária
            if (file === 'project-state.json' || file === 'active-state.json') return;

            let content = fs.readFileSync(filePath, 'utf8');
            let updated = false;

            // Substitui placeholders comuns
            if (content.includes('NOVO-PROJETO')) {
                content = content.replace(/NOVO-PROJETO/g, projectName);
                updated = true;
            }
            if (content.includes('NOVO PROJETO')) {
                content = content.replace(/NOVO PROJETO/g, projectName);
                updated = true;
            }

            if (updated) {
                fs.writeFileSync(filePath, content);
                // console.log(`   - Atualizado: ${file}`);
            }
        }
    });
}

initProject();
