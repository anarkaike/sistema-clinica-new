import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PROJECT_ROOT = path.resolve(__dirname, '../../../');
const OUTPUT_FILE = path.join(PROJECT_ROOT, '.ai-doc/reports/project-context-summary.txt');
const CONFIG_FILE = path.join(PROJECT_ROOT, '.ai-doc/memory/system-config.json');

function getGitSummary() {
    try {
        const branch = execSync('git branch --show-current', { cwd: PROJECT_ROOT }).toString().trim();
        const lastCommit = execSync('git log -1 --pretty=format:"%h - %s (%cr)"', { cwd: PROJECT_ROOT }).toString().trim();
        return `Branch: ${branch}\nLast Commit: ${lastCommit}`;
    } catch (e) {
        return 'Git summary unavailable (not a git repo?)';
    }
}

function getPackageVersion(file, packageName) {
    if (!fs.existsSync(file)) return 'N/A';
    try {
        const content = JSON.parse(fs.readFileSync(file, 'utf8'));
        const deps = { ...content.dependencies, ...content.devDependencies, ...content['require'], ...content['require-dev'] };
        return deps[packageName] || 'Not installed';
    } catch (e) {
        return 'Error parsing file';
    }
}

function updateSystemConfig(state) {
    if (!fs.existsSync(CONFIG_FILE)) return;
    try {
        const config = JSON.parse(fs.readFileSync(CONFIG_FILE, 'utf8'));
        config.project_state = {
            ...config.project_state,
            ...state,
            last_analysis: new Date().toISOString()
        };
        fs.writeFileSync(CONFIG_FILE, JSON.stringify(config, null, 2));
        console.log('✅ system-config.json updated with project state.');
    } catch (e) {
        console.error('❌ Failed to update system-config.json:', e.message);
    }
}

function getDirectoryStructure(dir, depth = 0, maxDepth = 2) {
    if (depth > maxDepth) return '';
    let output = '';
    const prefix = '  '.repeat(depth);
    
    try {
        const items = fs.readdirSync(dir, { withFileTypes: true });
        for (const item of items) {
            if (item.name.startsWith('.') || item.name === 'node_modules' || item.name === 'vendor') continue;
            
            if (item.isDirectory()) {
                output += `${prefix}📁 ${item.name}/\n`;
                output += getDirectoryStructure(path.join(dir, item.name), depth + 1, maxDepth);
            } else {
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
    
    const packageJson = path.join(PROJECT_ROOT, 'package.json');
    const composerJson = path.join(PROJECT_ROOT, 'composer.json');

    const state = {
        frameworks: {
            laravel: getPackageVersion(composerJson, 'laravel/framework'),
            vue: getPackageVersion(packageJson, 'vue'),
            vite: getPackageVersion(packageJson, 'vite')
        },
        languages: {
            php: getPackageVersion(composerJson, 'php'),
            node: process.version
        }
    };

    let summary = `PROJECT CONTEXT SUMMARY\n`;
    summary += `Generated: ${new Date().toISOString()}\n`;
    summary += `----------------------------------------\n\n`;

    summary += `### 1. Project State\n`;
    summary += `Laravel: ${state.frameworks.laravel}\n`;
    summary += `Vue: ${state.frameworks.vue}\n`;
    summary += `PHP: ${state.languages.php}\n`;
    summary += `Node: ${state.languages.node}\n\n`;

    summary += `### 2. Git Status\n${getGitSummary()}\n\n`;

    summary += `### 3. High-Level Structure\n`;
    summary += getDirectoryStructure(PROJECT_ROOT, 0, 2);

    summary += `\n----------------------------------------\n`;
    summary += `End of Summary\n`;

    fs.writeFileSync(OUTPUT_FILE, summary);
    console.log(`✅ Summary generated at: ${OUTPUT_FILE}`);
    
    updateSystemConfig(state);
}

main();
