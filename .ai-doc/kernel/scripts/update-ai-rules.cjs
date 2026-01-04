const fs = require('fs');
const path = require('path');

const ROOT_DIR = path.resolve(__dirname, '../../');
const SOURCE_FILE = path.join(ROOT_DIR, '.ai-doc/ai-instructions.md');
const ACTIONS_DIR = path.join(ROOT_DIR, '.ai-doc/actions');
const WINDSURF_WORKFLOWS_DIR = path.join(ROOT_DIR, '.windsurf/workflows');

const TARGETS = [
    {
        path: '.windsurfrules',
        type: 'markdown'
    },
    {
        path: '.cursor/rules/rules-agents.mdc',
        type: 'cursor-mdc',
        frontmatter: `---
description: General AI Agent Rules and Protocol
globs: 
---
`
    },
    {
        path: '.trae/rules/project_rules.md',
        type: 'markdown'
    },
    {
        path: '.github/copilot-instructions.md',
        type: 'markdown'
    }
];

function getWorkflowName(filename) {
    const base = filename.replace('.md', '');
    
    // Explicit mappings for clearer names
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

    // Fallback: ACTION--CATEGORY--NAME -> ai-category-name
    const parts = base.split('--');
    if (parts.length >= 3 && parts[0] === 'ACTION') {
        return `ai-${parts[1].toLowerCase()}-${parts[2].toLowerCase()}`;
    }
    
    return `ai-${base.toLowerCase().replace('action--', '')}`;
}

function generateWorkflowsSection() {
    if (!fs.existsSync(ACTIONS_DIR)) return '';

    const files = fs.readdirSync(ACTIONS_DIR).filter(f => f.endsWith('.md') && f.startsWith('ACTION--'));
    
    let section = '| Workflow Name | Action File | Description |\n';
    section += '| :--- | :--- | :--- |\n';

    files.forEach(file => {
        const name = getWorkflowName(file);
        
        // Try to read description from the first line of the file (assuming # Title)
        let desc = 'Execute protocol';
        try {
            const content = fs.readFileSync(path.join(ACTIONS_DIR, file), 'utf8');
            const lines = content.split('\n');
            // Find first header
            const header = lines.find(l => l.startsWith('# '));
            if (header) {
                desc = header.replace('# ', '').trim();
            }
        } catch (e) {
            console.error(`Error reading description for ${file}:`, e);
        }
        
        section += `| **${name}** | [.ai-doc/actions/${file}](.ai-doc/actions/${file}) | ${desc} |\n`;
    });

    return section;
}

function generateWindsurfWorkflows() {
    if (!fs.existsSync(ACTIONS_DIR)) return;

    if (!fs.existsSync(WINDSURF_WORKFLOWS_DIR)) {
        console.log(`📁 Creating directory: ${WINDSURF_WORKFLOWS_DIR}`);
        fs.mkdirSync(WINDSURF_WORKFLOWS_DIR, { recursive: true });
    }

    const files = fs.readdirSync(ACTIONS_DIR).filter(f => f.endsWith('.md') && f.startsWith('ACTION--'));
    
    console.log('🌊 Generating Windsurf workflows...');

    files.forEach(file => {
        const name = getWorkflowName(file);
        
        // Try to read description from the first line of the file (assuming # Title)
        let desc = 'Execute protocol';
        try {
            const content = fs.readFileSync(path.join(ACTIONS_DIR, file), 'utf8');
            const lines = content.split('\n');
            // Find first header
            const header = lines.find(l => l.startsWith('# '));
            if (header) {
                desc = header.replace('# ', '').trim();
            }
        } catch (e) {
            console.error(`Error reading description for ${file}:`, e);
        }

        const workflowContent = `---
description: ${desc}
---
# Execute Protocol: ${name}

1. Read the protocol file: .ai-doc/actions/${file}
2. Execute the steps exactly as described in that file.
`;

        const workflowPath = path.join(WINDSURF_WORKFLOWS_DIR, `${name}.md`);
        fs.writeFileSync(workflowPath, workflowContent);
    });
}

function updateRules() {
    console.log('🔄 Starting AI Rules Synchronization...');
    console.log(`📖 Reading source: ${SOURCE_FILE}`);

    if (!fs.existsSync(SOURCE_FILE)) {
        console.error(`❌ Source file not found: ${SOURCE_FILE}`);
        process.exit(1);
    }

    const sourceContent = fs.readFileSync(SOURCE_FILE, 'utf8');
    const workflowsTable = generateWorkflowsSection();
    
    // Inject workflows table
    const finalSourceContent = sourceContent.replace('<!-- DYNAMIC_WORKFLOWS -->', workflowsTable);

    // Generate Windsurf Workflows
    generateWindsurfWorkflows();

    TARGETS.forEach(target => {
        const targetPath = path.join(ROOT_DIR, target.path);
        const targetDir = path.dirname(targetPath);

        // Ensure directory exists
        if (!fs.existsSync(targetDir)) {
            console.log(`📁 Creating directory: ${targetDir}`);
            fs.mkdirSync(targetDir, { recursive: true });
        }

        let finalContent = finalSourceContent;

        // Add frontmatter if needed
        if (target.type === 'cursor-mdc' && target.frontmatter) {
            finalContent = target.frontmatter + '\n' + finalSourceContent;
        }

        console.log(`✍️  Writing to: ${target.path}`);
        fs.writeFileSync(targetPath, finalContent);
    });

    console.log('✅ All files synchronized successfully!');
}

updateRules();
