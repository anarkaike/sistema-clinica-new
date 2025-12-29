import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

// Importa as integrações
import windsurf from './ide-integrations/windsurf.js';
import cursor from './ide-integrations/cursor.js';
import trae from './ide-integrations/trae.js';
import copilot from './ide-integrations/copilot.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Configuração de caminhos
const projectRoot = path.resolve(__dirname, '../../');
const aiInstructionsPath = path.join(projectRoot, '.ai-doc-smart/ai-instructions.md');

// Lista de integrações ativas
const INTEGRATIONS = [
    windsurf,
    cursor,
    trae,
    copilot
];

console.log('🤖 Syncing AI Agent Rules (Modular System)...');

try {
    // 1. Lê a Fonte da Verdade (SSoT)
    if (!fs.existsSync(aiInstructionsPath)) {
        throw new Error(`Arquivo mestre não encontrado: ${aiInstructionsPath}`);
    }
    const masterInstructions = fs.readFileSync(aiInstructionsPath, 'utf8');
    console.log(`📜 Source loaded: ${path.basename(aiInstructionsPath)}`);

    // 2. Executa cada integração
    for (const integration of INTEGRATIONS) {
        try {
            console.log(`\n🔌 Running integration: ${integration.name}`);
            integration.update(projectRoot, masterInstructions);
        } catch (err) {
            console.error(`❌ Falha na integração ${integration.name}:`, err.message);
            // Não para o loop, tenta as próximas
        }
    }

    console.log('\n✅ AI Rules synchronization complete across all configured IDEs.');

} catch (error) {
    console.error('🔥 Critical Error:', error);
    process.exit(1);
}
