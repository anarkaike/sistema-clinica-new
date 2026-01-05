import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { updateFileWithMarkers } from '../_core/utils/file-manager.js';

// Importa as integrações
import windsurf from './ide-integrations/windsurf.js';
import cursor from './ide-integrations/cursor.js';
import trae from './ide-integrations/trae.js';
import copilot from './ide-integrations/copilot.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Configuração de caminhos
const projectRoot = path.resolve(__dirname, '../../../../');
const aiInstructionsPath = path.join(projectRoot, '.ai-doc/ai-instructions.md');
const aiModulesDir = path.join(projectRoot, '.ai-doc/ai-modules');
const docTemplatesDir = path.join(projectRoot, 'docs/99--tmps');
const identificationsDir = path.join(projectRoot, 'docs/10--tasks/11--coffe-break/identifications');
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
    const normalized = base
        .replace(/^tool--/i, '')
        .split('--')
        .map(part => part.trim().toLowerCase())
        .filter(Boolean)
        .join('-');

    return `ai-${normalized || 'workflow'}`;
}

function collectToolFiles() {
    if (!fs.existsSync(aiModulesDir)) return [];

    const modules = fs.readdirSync(aiModulesDir).filter(entry => {
        const fullPath = path.join(aiModulesDir, entry);
        return fs.statSync(fullPath).isDirectory();
    });

    const tools = [];

    modules.forEach(modName => {
        const toolsDir = path.join(aiModulesDir, modName, 'tools');
        if (!fs.existsSync(toolsDir)) return;

        const files = fs.readdirSync(toolsDir).filter(file => file.startsWith('tool--') && file.endsWith('.md'));
        files.forEach(file => {
            tools.push({
                module: modName,
                file,
                absolutePath: path.join(toolsDir, file),
                relativePath: `.ai-doc/ai-modules/${modName}/tools/${file}`
            });
        });
    });

    return tools.sort((a, b) => a.relativePath.localeCompare(b.relativePath));
}

function generateWorkflowsSection(toolFiles) {
    if (!toolFiles.length) return '';

    let section = '| Workflow Name | Instruction File | Description |\n';
    section += '| :--- | :--- | :--- |\n';

    toolFiles.forEach(tool => {
        const name = getWorkflowName(tool.file);
        let desc = 'Execute protocol';

        try {
            const content = fs.readFileSync(tool.absolutePath, 'utf8');
            const header = content.split('\n').find(line => line.startsWith('# '));
            if (header) {
                desc = header.replace('# ', '').trim();
            }
        } catch (error) {
            console.error(`Error reading description for ${tool.relativePath}:`, error);
        }

        section += `| **${name}** | [${tool.relativePath}](${tool.relativePath}) | ${desc} |\n`;
    });

    return section;
}

function generateWindsurfWorkflows(toolFiles) {
    if (!toolFiles.length) return;

    if (!fs.existsSync(windsurfWorkflowsDir)) {
        console.log(`📁 Creating directory: ${windsurfWorkflowsDir}`);
        fs.mkdirSync(windsurfWorkflowsDir, { recursive: true });
    }

    console.log('🌊 Generating Windsurf workflows...');

    toolFiles.forEach(tool => {
        const name = getWorkflowName(tool.file);
        let desc = 'Execute protocol';

        try {
            const content = fs.readFileSync(tool.absolutePath, 'utf8');
            const header = content.split('\n').find(line => line.startsWith('# '));
            if (header) {
                desc = header.replace('# ', '').trim();
            }
        } catch (error) {
            console.error(`Error reading description for ${tool.relativePath}:`, error);
        }

        const workflowContent = `---
description: ${desc}
---
# Execute Protocol: ${name}

1. Read the protocol file: ${tool.relativePath}
2. Execute the steps exactly as described in that file.
`;

        const workflowPath = path.join(windsurfWorkflowsDir, `${name}.md`);
        fs.writeFileSync(workflowPath, workflowContent);
    });
}

function getDocTargets() {
    return [
        {
            label: 'GEMINI Prompt',
            path: path.join(projectRoot, 'GEMINI.md'),
            type: 'markdown',
            startMarker: '<!-- AI-DOC-INSTRUCTIONS:START -->',
            endMarker: '<!-- AI-DOC-INSTRUCTIONS:END -->'
        },
        {
            label: 'Responses Partial Footer',
            path: path.join(projectRoot, '.ai-doc/ai-modules/___responses/_partial-footer.md'),
            type: 'markdown',
            startMarker: '<!-- AI-DOC-INSTRUCTIONS:START -->',
            endMarker: '<!-- AI-DOC-INSTRUCTIONS:END -->'
        },
        {
            label: 'Task Protocol (New Task)',
            path: path.join(docTemplatesDir, 'contexts/tasks/work/ai--action--new-task.md'),
            type: 'markdown',
            startMarker: '<!-- AI-DOC-INSTRUCTIONS:START -->',
            endMarker: '<!-- AI-DOC-INSTRUCTIONS:END -->'
        },
        {
            label: 'Task Protocol (Work on Task)',
            path: path.join(docTemplatesDir, 'contexts/tasks/work/ai--action--work-on-task.md'),
            type: 'markdown',
            startMarker: '<!-- AI-DOC-INSTRUCTIONS:START -->',
            endMarker: '<!-- AI-DOC-INSTRUCTIONS:END -->'
        },
        {
            label: 'Task Protocol (Status)',
            path: path.join(docTemplatesDir, 'contexts/tasks/work/ai--action--task-status.md'),
            type: 'markdown',
            startMarker: '<!-- AI-DOC-INSTRUCTIONS:START -->',
            endMarker: '<!-- AI-DOC-INSTRUCTIONS:END -->'
        },
        {
            label: 'Task Protocol (New Task from Analysis)',
            path: path.join(docTemplatesDir, 'contexts/tasks/work/ai--action--new-task-from-analysis.md'),
            type: 'markdown',
            startMarker: '<!-- AI-DOC-INSTRUCTIONS:START -->',
            endMarker: '<!-- AI-DOC-INSTRUCTIONS:END -->'
        },
        {
            label: 'Identity Protocol (Switch Codename)',
            path: path.join(docTemplatesDir, 'contexts/ias/ai--action--switch-codename.md'),
            type: 'markdown',
            startMarker: '<!-- AI-DOC-INSTRUCTIONS:START -->',
            endMarker: '<!-- AI-DOC-INSTRUCTIONS:END -->'
        },
        {
            label: 'Queue Protocol (Go Task)',
            path: path.join(docTemplatesDir, 'contexts/tasks/queue/ai--action--go-task.md'),
            type: 'markdown',
            startMarker: '<!-- AI-DOC-INSTRUCTIONS:START -->',
            endMarker: '<!-- AI-DOC-INSTRUCTIONS:END -->'
        },
        {
            label: 'Memory Module Instruction',
            path: path.join(projectRoot, '.ai-doc/ai-modules/___memory/instruction.md'),
            type: 'markdown',
            startMarker: '<!-- AI-DOC-INSTRUCTIONS:START -->',
            endMarker: '<!-- AI-DOC-INSTRUCTIONS:END -->'
        },
        {
            label: 'Queue Module Instruction',
            path: path.join(projectRoot, '.ai-doc/ai-modules/___queue/instruction.md'),
            type: 'markdown',
            startMarker: '<!-- AI-DOC-INSTRUCTIONS:START -->',
            endMarker: '<!-- AI-DOC-INSTRUCTIONS:END -->'
        },
        {
            label: 'Changelog Module Instruction',
            path: path.join(projectRoot, '.ai-doc/ai-modules/___changelog/instruction.md'),
            type: 'markdown',
            startMarker: '<!-- AI-DOC-INSTRUCTIONS:START -->',
            endMarker: '<!-- AI-DOC-INSTRUCTIONS:END -->'
        }
    ];
}

function injectInstructionsIntoDocs(docTargets, instructions) {
    docTargets.forEach(target => {
        try {
            console.log(`\n📝 Updating ${target.label}`);
            updateFileWithMarkers(
                target.path,
                instructions,
                target.startMarker,
                target.endMarker
            );
        } catch (error) {
            console.error(`❌ Falha ao atualizar ${target.label}:`, error.message);
        }
    });
}

try {
    // 1. Lê a Fonte da Verdade (SSoT)
    if (!fs.existsSync(aiInstructionsPath)) {
        throw new Error(`Arquivo mestre não encontrado: ${aiInstructionsPath}`);
    }
    const masterInstructions = fs.readFileSync(aiInstructionsPath, 'utf8');
    console.log(`📜 Source loaded: ${path.basename(aiInstructionsPath)}`);

    const toolFiles = collectToolFiles();
    const workflowsTable = generateWorkflowsSection(toolFiles);
    const finalInstructions = masterInstructions.replace('<!-- DYNAMIC_WORKFLOWS -->', workflowsTable);
    generateWindsurfWorkflows(toolFiles);

    // 2. Injeta instruções em documentos base e presets
    const docTargets = getDocTargets();
    injectInstructionsIntoDocs(docTargets, finalInstructions);

    // 3. Executa integrações de IDE
    for (const integration of INTEGRATIONS) {
        try {
            console.log(`\n🔌 Running integration: ${integration.name}`);
            integration.update(projectRoot, finalInstructions);
        } catch (err) {
            console.error(`❌ Falha na integração ${integration.name}:`, err.message);
        }
    }

    console.log('\n✅ AI Rules synchronization complete across all configured destinations.');

} catch (error) {
    console.error('🔥 Critical Error:', error);
    process.exit(1);
}
