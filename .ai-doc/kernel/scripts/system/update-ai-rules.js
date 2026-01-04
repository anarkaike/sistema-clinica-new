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
const projectRoot = path.resolve(__dirname, '../../../');
const aiInstructionsPath = path.join(projectRoot, '.ai-doc/ai-instructions.md');
const actionsDir = path.join(projectRoot, '.ai-doc/instructions');
const windsurfWorkflowsDir = path.join(projectRoot, '.windsurf/workflows');

// Lista de integrações ativas
const INTEGRATIONS = [
    windsurf,
    cursor,
    trae,
    copilot
];

console.log('🤖 Syncing AI Agent Rules (Modular System)...');

function getWorkflowName(filename) {
    const base = filename.replace('.md', '');

    // Mapeamento dinâmico simples
    // instruction--create-task -> ai-create-task
    if (base.startsWith('instruction--')) {
        return 'ai-' + base.replace('instruction--', '');
    }
    
    // Fallback para legado
    const parts = base.split('--');
    if (parts.length >= 2) {
        return `ai-${parts[parts.length-1].toLowerCase()}`;
    }

    return `ai-${base.toLowerCase()}`;
}

function generateWorkflowsSection() {
    if (!fs.existsSync(actionsDir)) return '';

    const files = fs.readdirSync(actionsDir).filter(file => file.endsWith('.md'));

    let section = '| Workflow Name | Instruction File | Description |\n';
    section += '| :--- | :--- | :--- |\n';

    files.forEach(file => {
        const name = getWorkflowName(file);
        let desc = 'Execute protocol';

        try {
            const content = fs.readFileSync(path.join(actionsDir, file), 'utf8');
            const header = content.split('\n').find(line => line.startsWith('# '));
            if (header) {
                desc = header.replace('# ', '').trim();
            }
        } catch (error) {
            console.error(`Error reading description for ${file}:`, error);
        }

        section += `| **${name}** | [.ai-doc/instructions/${file}](.ai-doc/instructions/${file}) | ${desc} |\n`;
    });

    return section;
}

function generateWindsurfWorkflows() {
    if (!fs.existsSync(actionsDir)) return;

    if (!fs.existsSync(windsurfWorkflowsDir)) {
        console.log(`📁 Creating directory: ${windsurfWorkflowsDir}`);
        fs.mkdirSync(windsurfWorkflowsDir, { recursive: true });
    }

    const files = fs.readdirSync(actionsDir).filter(file => file.endsWith('.md') && file.startsWith('ACTION--'));
    console.log('🌊 Generating Windsurf workflows...');

    files.forEach(file => {
        const name = getWorkflowName(file);
        let desc = 'Execute protocol';

        try {
            const content = fs.readFileSync(path.join(actionsDir, file), 'utf8');
            const header = content.split('\n').find(line => line.startsWith('# '));
            if (header) {
                desc = header.replace('# ', '').trim();
            }
        } catch (error) {
            console.error(`Error reading description for ${file}:`, error);
        }

        const workflowContent = `---
description: ${desc}
---
# Execute Protocol: ${name}

1. Read the protocol file: .ai-doc/actions/${file}
2. Execute the steps exactly as described in that file.
`;

        const workflowPath = path.join(windsurfWorkflowsDir, `${name}.md`);
        fs.writeFileSync(workflowPath, workflowContent);
    });
}

try {
    // 1. Lê a Fonte da Verdade (SSoT)
    if (!fs.existsSync(aiInstructionsPath)) {
        throw new Error(`Arquivo mestre não encontrado: ${aiInstructionsPath}`);
    }
    const masterInstructions = fs.readFileSync(aiInstructionsPath, 'utf8');
    console.log(`📜 Source loaded: ${path.basename(aiInstructionsPath)}`);

    const workflowsTable = generateWorkflowsSection();
    const finalInstructions = masterInstructions.replace('<!-- DYNAMIC_WORKFLOWS -->', workflowsTable);
    generateWindsurfWorkflows();

    // 2. Executa cada integração
    for (const integration of INTEGRATIONS) {
        try {
            console.log(`\n🔌 Running integration: ${integration.name}`);
            integration.update(projectRoot, finalInstructions);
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
