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
const actionsDir = path.join(projectRoot, '.ai-doc/actions');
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

    const mappings = {
        'ACTION--ANALYSIS--create': 'ai-new-analysis',
        'ACTION--INIT--analyze-project': 'ai-init-analyze',
        'ACTION--INIT--setup-windsurf': 'ai-init-windsurf',
        'ACTION--INIT--understand-project': 'ai-init-understand',
        'ACTION--MEMORY--read-state': 'ai-memory-read',
        'ACTION--QA--fix-warnings': 'ai-qa-fix',
        'ACTION--QA--lint-docs': 'ai-qa-lint',
        'ACTION--REPORT--generate-dashboard': 'ai-report-dashboard',
        'ACTION--SOCIAL--coffee-break': 'ai-coffee-break',
        'ACTION--SOCIAL--meeting-comment': 'ai-meeting-comment',
        'ACTION--SYSTEM--autoconfig': 'ai-auto-config',
        'ACTION--SYSTEM--create-ai-agent': 'ai-create-agent',
        'ACTION--SYSTEM--embody-persona': 'ai-persona',
        'ACTION--SYSTEM--generate-docs-structure': 'ai-gen-docs',
        'ACTION--SYSTEM--migrate-references': 'ai-migrate-refs',
        'ACTION--SYSTEM--migrate-template-type': 'ai-migrate-tpl',
        'ACTION--SYSTEM--self-correction': 'ai-self-correction',
        'ACTION--SYSTEM--switch-codename': 'ai-switch-name',
        'ACTION--SYSTEM--update-ide-rules': 'ai-update-rules',
        'ACTION--TASK--create-from-analysis': 'ai-task-from-analysis',
        'ACTION--TASK--create-from-tests': 'ai-task-from-tests',
        'ACTION--TASK--create-new': 'ai-new-task',
        'ACTION--TASK--execute': 'ai-task-execute',
        'ACTION--TASK--update-status': 'ai-task-status'
    };

    if (mappings[base]) return mappings[base];

    const parts = base.split('--');
    if (parts.length >= 3 && parts[0] === 'ACTION') {
        return `ai-${parts[1].toLowerCase()}-${parts[2].toLowerCase()}`;
    }

    return `ai-${base.toLowerCase().replace('action--', '')}`;
}

function generateWorkflowsSection() {
    if (!fs.existsSync(actionsDir)) return '';

    const files = fs.readdirSync(actionsDir).filter(file => file.endsWith('.md') && file.startsWith('ACTION--'));

    let section = '| Workflow Name | Action File | Description |\n';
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

        section += `| **${name}** | [.ai-doc/actions/${file}](.ai-doc/actions/${file}) | ${desc} |\n`;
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
