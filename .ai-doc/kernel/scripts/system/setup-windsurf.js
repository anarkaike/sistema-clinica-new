import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Caminho para o arquivo de regras na raiz do projeto
const projectRoot = path.resolve(__dirname, '../../');
const windsurfRulesPath = path.join(projectRoot, '.windsurfrules');

// Conteúdo da regra de workflow
const workflowRuleContent = `
## ⚡ AI Doc Smart Workflows

Quando o usuário usar o prefixo \`/doc-a\` ou solicitar uma ação de documentação:

1.  Consulte o catálogo em \`.ai-doc/ai-modules/___core/tools/README.md\`.
2.  Identifique o tool \`tool--*.md\` correspondente ao pedido do usuário.
3.  **MANDATÓRIO**: Leia o arquivo do tool (ex: \`.ai-doc/ai-modules/___tasks/tools/tool--execute.md\`) para carregar o protocolo completo.
4.  Siga rigorosamente as instruções contidas naquele arquivo específico.
`;

console.log('🤖 Configurando Workflows do Windsurf...');

try {
    let content = '';

    // Verifica se o arquivo já existe
    if (fs.existsSync(windsurfRulesPath)) {
        content = fs.readFileSync(windsurfRulesPath, 'utf8');
        console.log('📄 Arquivo .windsurfrules encontrado.');

        // Verifica se a regra já foi adicionada
        if (content.includes('## ⚡ AI Doc Smart Workflows')) {
            console.log('✅ A regra de workflows já existe no arquivo. Nenhuma alteração necessária.');
        } else {
            // Adiciona a regra no final do arquivo
            // Garante que haja uma quebra de linha antes
            const newContent = content.trim() + '\n\n' + workflowRuleContent.trim() + '\n';
            fs.writeFileSync(windsurfRulesPath, newContent, 'utf8');
            console.log('✅ Regra de workflows adicionada ao final do arquivo .windsurfrules.');
        }
    } else {
        // Cria o arquivo se não existir
        content = '# Windsurf Rules\n\n' + workflowRuleContent.trim() + '\n';
        fs.writeFileSync(windsurfRulesPath, content, 'utf8');
        console.log('✨ Arquivo .windsurfrules criado com a regra de workflows.');
    }

} catch (error) {
    console.error('❌ Erro ao configurar workflows:', error);
    process.exit(1);
}
