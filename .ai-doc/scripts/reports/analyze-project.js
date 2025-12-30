import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PROJECT_ROOT = path.resolve(__dirname, '../../../');
const OUTPUT_FILE = path.join(PROJECT_ROOT, '.ai-doc/reports/project-context-summary.txt');

function getGitSummary() {
    try {
        const branch = execSync('git branch --show-current', { cwd: PROJECT_ROOT }).toString().trim();
        const lastCommit = execSync('git log -1 --pretty=format:"%h - %s (%cr)"', { cwd: PROJECT_ROOT }).toString().trim();
        return `Branch: ${branch}\nLast Commit: ${lastCommit}`;
    } catch (e) {
        return 'Git summary unavailable (not a git repo?)';
    }
}

function getDirectoryStructure(dir, depth = 0, maxDepth = 2) {
    if (depth > maxDepth) return '';
    let output = '';
    const prefix = '  '.repeat(depth);
    
    try {
        const items = fs.readdirSync(dir, { withFileTypes: true });
        for (const item of items) {
            if (item.name.startsWith('.') || item.name === 'node_modules') continue;
            
            if (item.isDirectory()) {
                output += `${prefix}📁 ${item.name}/\n`;
                output += getDirectoryStructure(path.join(dir, item.name), depth + 1, maxDepth);
            } else {
                // Limit file listing to avoid noise
                if (depth <= 1) { 
                    output += `${prefix}📄 ${item.name}\n`;
                }
            }
        }
    } catch (e) {
        output += `${prefix}Error reading directory\n`;
    }
    return output;
}

function main() {
    console.log('🔍 Analyzing Project Structure...');
    
    let summary = `PROJECT CONTEXT SUMMARY\n`;
    summary += `Generated: ${new Date().toISOString()}\n`;
    summary += `----------------------------------------\n\n`;

    summary += `### 1. Git Status\n${getGitSummary()}\n\n`;

    summary += `### 2. High-Level Structure\n`;
    summary += getDirectoryStructure(PROJECT_ROOT, 0, 2);

    summary += `\n----------------------------------------\n`;
    summary += `End of Summary\n`;

    fs.writeFileSync(OUTPUT_FILE, summary);
    console.log(`✅ Summary generated at: ${OUTPUT_FILE}`);
}

main();
