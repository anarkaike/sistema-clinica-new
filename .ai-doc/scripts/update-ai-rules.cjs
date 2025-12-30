const fs = require('fs');
const path = require('path');

const ROOT_DIR = path.resolve(__dirname, '../../');
const SOURCE_FILE = path.join(ROOT_DIR, '.ai-doc/ai-instructions.md');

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

function updateRules() {
    console.log('🔄 Starting AI Rules Synchronization...');
    console.log(`📖 Reading source: ${SOURCE_FILE}`);

    if (!fs.existsSync(SOURCE_FILE)) {
        console.error(`❌ Source file not found: ${SOURCE_FILE}`);
        process.exit(1);
    }

    const sourceContent = fs.readFileSync(SOURCE_FILE, 'utf8');

    TARGETS.forEach(target => {
        const targetPath = path.join(ROOT_DIR, target.path);
        const targetDir = path.dirname(targetPath);

        // Ensure directory exists
        if (!fs.existsSync(targetDir)) {
            console.log(`📁 Creating directory: ${targetDir}`);
            fs.mkdirSync(targetDir, { recursive: true });
        }

        let finalContent = sourceContent;

        // Add frontmatter if needed
        if (target.type === 'cursor-mdc' && target.frontmatter) {
            finalContent = target.frontmatter + '\n' + sourceContent;
        }

        console.log(`✍️  Writing to: ${target.path}`);
        fs.writeFileSync(targetPath, finalContent);
    });

    console.log('✅ All files synchronized successfully!');
}

updateRules();
