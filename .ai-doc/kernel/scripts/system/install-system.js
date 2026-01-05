import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { execSync } from 'child_process';
import readline from 'readline';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PROJECT_ROOT = path.resolve(__dirname, '../../../../');
const SCRIPTS_DIR = path.join(PROJECT_ROOT, '.ai-doc/kernel/scripts');
const KERNEL_DIR = path.join(PROJECT_ROOT, '.ai-doc/kernel');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

const question = (query) => new Promise((resolve) => rl.question(query, resolve));

async function runInstallation() {
    console.log('\n🚀 INICIANDO INSTALAÇÃO DO SISTEMA AI-SMART-DOC\n');
    console.log('Este assistente irá configurar todo o ambiente do .ai-doc para você.\n');

    try {
        // 1. Inicialização do Projeto (Nome e Placeholders)
        console.log('--- ETAPA 1: Identificação do Projeto ---');
        // Chamamos o init-project.js. Como ele é interativo, talvez seja melhor importar a lógica ou executá-lo em child_process com stdio inherit
        // Vamos usar execSync com stdio inherit para manter a interatividade do script filho
        try {
            execSync(`node "${path.join(SCRIPTS_DIR, 'system/init-project.js')}"`, { stdio: 'inherit' });
        } catch (e) {
            console.error('Erro na inicialização do projeto. Continuando...', e.message);
        }

        console.log('\n--- ETAPA 2: Geração da Estrutura de Documentação ---');
        console.log('Criando a pasta /docs baseada nos templates...');
        execSync(`node "${path.join(SCRIPTS_DIR, 'docs/generate-docs.js')}"`, { stdio: 'inherit' });

        console.log('\n--- ETAPA 3: Sincronização de Regras de IA ---');
        console.log('Injetando regras nas configurações da IDE (.cursor, .vscode, .trae)...');
        // Usar o novo build system
        execSync(`node "${path.join(KERNEL_DIR, 'build.cjs')}"`, { stdio: 'inherit' });

        console.log('\n--- ETAPA 4: Validação de Identidades ---');
        execSync(`node "${path.join(SCRIPTS_DIR, 'system/validate-identities.js')}"`, { stdio: 'inherit' });

        console.log('\n✅ INSTALAÇÃO CONCLUÍDA COM SUCESSO!');
        console.log('O sistema .ai-doc está pronto para uso.');
        console.log('\n👉 Próximos passos sugeridos:');
        console.log('   1. Execute "npm run ai:health" para verificar a saúde do sistema.');
        console.log('   2. Comece a documentar criando uma task via "ACTION--TASK--create-new.md".');

    } catch (error) {
        console.error('\n❌ Erro fatal durante a instalação:', error);
    } finally {
        rl.close();
    }
}

runInstallation();
