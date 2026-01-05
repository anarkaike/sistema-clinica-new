const fs = require('fs');
const path = require('path');

// Helper to parse args
const args = process.argv.slice(2);
const getArg = (key) => {
    const index = args.findIndex(arg => arg.startsWith(`--${key}=`));
    if (index !== -1) return args[index].split('=')[1];
    return null;
};

const title = getArg('title');

if (!title) {
    console.error('❌ Error: Please provide a title using --title="My Task Title"');
    process.exit(1);
}

const cleanTitle = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
const date = new Date().toISOString().split('T')[0].replace(/-/g, '');
const filename = `TASK-${date}--${cleanTitle}.md`;

// Adjusted paths based on kernel/scripts/tasks location
const templatePath = path.resolve(__dirname, '../../../ai-modules/___tasks/template.md');
// Target: .ai-doc/data/tasks/22--get-a-new-task
const targetDir = path.resolve(__dirname, '../../../../.ai-doc/data/tasks/22--get-a-new-task');
const targetPath = path.join(targetDir, filename);

if (!fs.existsSync(templatePath)) {
    console.error(`❌ Template not found at ${templatePath}`);
    process.exit(1);
}

if (!fs.existsSync(targetDir)) {
    // Try creating it if it doesn't exist, though it should
    try {
        fs.mkdirSync(targetDir, { recursive: true });
    } catch (e) {
        console.error(`❌ Could not create directory ${targetDir}: ${e.message}`);
        process.exit(1);
    }
}

let content = fs.readFileSync(templatePath, 'utf8');

// Replace placeholders
// Note: Simple replacement. A more robust solution would use a proper template engine.
content = content.replace(/Título da Task/g, title);
content = content.replace(/YYYY-MM-DD/g, new Date().toISOString().split('T')[0]);

fs.writeFileSync(targetPath, content);

console.log(`✅ Task created successfully!`);
console.log(`📄 File: ${targetPath}`);
console.log(`\n👉 Next steps:`);
console.log(`1. Edit the file to add details.`);
console.log(`2. Move it to '33--in-dev' when ready to start.`);
