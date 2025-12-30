import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const mappings = [
    { old: '00-folder-readme.md', new: 'TPL--DOC--folder-readme.md' },
    { old: '01-entity.md', new: 'TPL--DOC--entity.md' },
    { old: '02-tech-pattern.md', new: 'TPL--DOC--tech-pattern.md' },
    { old: '03-task-feature.md', new: 'TPL--TASK--feature.md' },
    { old: '04-analysis-rfc.md', new: 'TPL--DOC--analysis-rfc.md' },
    { old: '05-user-guide.md', new: 'TPL--DOC--user-guide.md' },
    { old: '06-bug-error.md', new: 'TPL--TASK--bug-fix.md' },
    { old: '07-business-rule.md', new: 'TPL--DOC--business-rule.md' },
    { old: '08-tech-stack-item.md', new: 'TPL--DOC--tech-stack.md' },
    { old: '09-automated-test.md', new: 'TPL--DOC--test-case.md' },
    { old: '10-identification.md', new: 'TPL--META--identification.md' },
    { old: '11-space.md', new: 'TPL--SPACE--generic.md' },
    { old: 'context-action.md', new: 'TPL--ACTION--generic.md' },
    { old: 'context-root.md', new: 'TPL--DOC--context-root.md' },
    { old: 'context-sub.md', new: 'TPL--DOC--context-sub.md' },
    { old: 'report-template.md', new: 'TPL--REPORT--generic.md' },
    { old: 'ai-autoconfig-action.md', new: 'ACTION--SYSTEM--autoconfig.md' },
    { old: 'ai-comment-coffee-break-action.md', new: 'ACTION--SOCIAL--coffee-break.md' },
    { old: 'ai-comment-meeting-action.md', new: 'ACTION--SOCIAL--meeting-comment.md' },
    { old: 'ai-create-new-ai-action.md', new: 'ACTION--SYSTEM--create-ai-agent.md' },
    { old: 'ai-embody-ai-action.md', new: 'ACTION--SYSTEM--embody-persona.md' },
    { old: 'ai-generate-dashboard-action.md', new: 'ACTION--REPORT--generate-dashboard.md' },
    { old: 'ai-generate-docs-action.md', new: 'ACTION--SYSTEM--generate-docs-structure.md' },
    { old: 'ai-lint-docs-action.md', new: 'ACTION--QA--lint-docs.md' },
    { old: 'ai-new-analysis-action.md', new: 'ACTION--ANALYSIS--create.md' },
    { old: 'ai-new-task-action.md', new: 'ACTION--TASK--create-new.md' },
    { old: 'ai-new-task-from-analysis-action.md', new: 'ACTION--TASK--create-from-analysis.md' },
    { old: 'ai-new-task-from-tests-action.md', new: 'ACTION--TASK--create-from-tests.md' },
    { old: 'ai-self-correction-action.md', new: 'ACTION--SYSTEM--self-correction.md' },
    { old: 'ai-switch-codename-action.md', new: 'ACTION--SYSTEM--switch-codename.md' },
    { old: 'ai-task-status-action.md', new: 'ACTION--TASK--update-status.md' },
    { old: 'ai-understand-project-action.md', new: 'ACTION--INIT--understand-project.md' },
    { old: 'ai-work-on-task-action.md', new: 'ACTION--TASK--execute.md' }
];

const dirsToScan = [
    path.join(__dirname, '../../docs'),
    path.join(__dirname, '../actions'),
    path.join(__dirname, '../templates'),
    path.join(__dirname, '../concepts'),
    path.join(__dirname, '../../README.md')
];

function scanDir(dir) {
    if (dir.endsWith('README.md') && fs.existsSync(dir)) {
         processFile(dir);
         return;
    }

    if (!fs.existsSync(dir)) return;

    const files = fs.readdirSync(dir);
    for (const file of files) {
        const fullPath = path.join(dir, file);
        const stat = fs.statSync(fullPath);
        if (stat.isDirectory()) {
            scanDir(fullPath);
        } else if (file.endsWith('.md') || file.endsWith('.json') || file.endsWith('.js')) {
            processFile(fullPath);
        }
    }
}

function processFile(filePath) {
    // Skip this script itself
    if (filePath === __filename) return;

    let content = fs.readFileSync(filePath, 'utf8');
    let changed = false;

    for (const mapping of mappings) {
        if (content.includes(mapping.old)) {
            // Use global replace
            const regex = new RegExp(mapping.old.replace(/\./g, '\\.'), 'g');
            content = content.replace(regex, mapping.new);
            changed = true;
        }
    }

    if (changed) {
        console.log(`Updating references in: ${filePath}`);
        try {
            fs.writeFileSync(filePath, content);
        } catch (error) {
            console.error(`Failed to write to ${filePath}: ${error.message}`);
        }
    }
}

console.log('Starting migration of references...');
for (const dir of dirsToScan) {
    scanDir(dir);
}
console.log('Migration completed.');
