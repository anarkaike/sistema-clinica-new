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
        // 3. Atualizar ai-manifest.json
        const manifestPath = path.join(AI_DOC_ROOT, 'ai-manifest.json');
        if (fs.existsSync(manifestPath)) {
            const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
            
            manifest.project_name = projectName;
            manifest.description = projectDesc;
            manifest.updated_at = new Date().toISOString();

            fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2));
            console.log('✅ ai-manifest.json atualizado.');
        } else {
            console.warn('⚠️ ai-manifest.json não encontrado.');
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
            // Ignora o próprio manifest para evitar loop ou reescrita desnecessária (já foi tratado)
            if (file === 'ai-manifest.json') return;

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
