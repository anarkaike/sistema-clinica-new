const fs = require('fs');
const path = require('path');

const TASKS_ROOT = path.resolve(__dirname, '../../../../.ai-doc/data/tasks');

const DIRS = [
    '11--coffe-break',
    '22--get-a-new-task',
    '33--in-dev',
    '55--backlog',
    '77--done'
];

console.log('📋 Available Tasks:\n');

let found = false;

DIRS.forEach(dir => {
    const fullPath = path.join(TASKS_ROOT, dir);
    if (fs.existsSync(fullPath)) {
        const files = fs.readdirSync(fullPath).filter(f => f.endsWith('.md') && f.toLowerCase() !== 'readme.md');
        if (files.length > 0) {
            found = true;
            console.log(`📂 ${dir}:`);
            files.forEach(f => console.log(`  - ${f}`));
            console.log('');
        }
    }
});

if (!found) {
    console.log('  (No tasks found)');
}
