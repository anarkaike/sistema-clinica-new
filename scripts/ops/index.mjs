#!/usr/bin/env node

import { Command } from 'commander';
import inquirer from 'inquirer';
import chalk from 'chalk';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { execSync } from 'child_process';
import os from 'os';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '../../');
const STATE_FILE = path.join(ROOT_DIR, '.ai-workspace/ops-state.json');
const WORKSPACE_DIR = path.join(ROOT_DIR, '.ai-workspace');
const HOME_DIR = os.homedir();
const NEURAL_LINK_FILE = path.join(HOME_DIR, '.ai-doc/swarm/neural_link.json');

// --- DISCOVERY LOGIC ---
const KNOWN_AGENTS = [
    { id: 'ollama', name: 'Ollama', type: 'local-llm', paths: ['.ollama'] },
    { id: 'cursor', name: 'Cursor IDE', type: 'ide-agent', paths: ['.cursor', 'Library/Application Support/Cursor'] },
    { id: 'trae', name: 'Trae IDE', type: 'ide-agent', paths: ['.trae', 'Library/Application Support/Trae'] },
    { id: 'windsurf', name: 'Windsurf IDE', type: 'ide-agent', paths: ['.windsurf', 'Library/Application Support/Windsurf'] },
    { id: 'copilot', name: 'GitHub Copilot', type: 'plugin', paths: ['.config/github-copilot'] },
    { id: 'openclaw', name: 'OpenClaw', type: 'autonomous', paths: ['.openclaw', 'Library/Application Support/OpenClaw'] },
    { id: 'claude', name: 'Claude Desktop', type: 'app', paths: ['Library/Application Support/Claude'] },
    { id: 'chatgpt', name: 'ChatGPT App', type: 'app', paths: ['Library/Application Support/OpenAI', 'Library/Application Support/ChatGPT'] },
    { id: 'gemini', name: 'Gemini CLI', type: 'cli', paths: ['.gemini'] },
    { id: 'codex', name: 'Codex', type: 'agent', paths: ['.codex', 'Library/Application Support/Codex'] },
    { id: 'continue', name: 'Continue', type: 'plugin', paths: ['.continue'] },
    { id: 'comfyui', name: 'ComfyUI', type: 'gen-ai', paths: ['Library/Application Support/ComfyUI'] },
    { id: 'sonnetai', name: 'Sonnet AI', type: 'agent', paths: ['Library/Application Support/sonnetai'] },
    { id: 'clawd', name: 'Clawd', type: 'agent', paths: ['clawd', 'clawd-main'] }
];

function scanRegistry() {
    const findings = [];
    let processes = [];
    try {
        processes = execSync('ps aux -o comm=', { encoding: 'utf8' }).split('\n').filter(Boolean);
    } catch (e) {}

    const hostname = os.hostname();

    KNOWN_AGENTS.forEach(agent => {
        let detected = false;
        let details = {
            id: agent.id,
            name: agent.name,
            type: agent.type,
            status: 'offline',
            hostname: hostname,
            locations: []
        };

        // Check Filesystem
        agent.paths.forEach(p => {
            const fullPath = path.join(HOME_DIR, p);
            if (fs.existsSync(fullPath)) {
                detected = true;
                details.locations.push(fullPath);
            }
        });

        // Check Processes
        const isRunning = processes.some(proc => 
            proc.toLowerCase().includes(agent.id) || 
            proc.toLowerCase().includes(agent.name.toLowerCase().replace(' ', ''))
        );

        if (isRunning) {
            detected = true;
            details.status = 'running';
        } else if (detected) {
            details.status = 'installed';
        }

        if (detected) {
            findings.push(details);
        }
    });

    return findings;
}

// --- STATE MANAGEMENT ---
function loadState() {
    if (!fs.existsSync(STATE_FILE)) {
        return { environments: {} };
    }
    return JSON.parse(fs.readFileSync(STATE_FILE, 'utf-8'));
}

function saveState(state) {
    const dir = path.dirname(STATE_FILE);
    if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(STATE_FILE, JSON.stringify(state, null, 2));
}

function getMothershipUrl() {
    const state = loadState();
    // Default to localhost if not set, but allow env var override
    return process.env.MOTHERSHIP_URL || state.mothership_url || 'http://localhost:3456';
}

function setMothershipUrl(url) {
    const state = loadState();
    state.mothership_url = url;
    saveState(state);
}

function getAgentTrustLevel() {
    const state = loadState();
    return state.agent_trust_level || 5; // Default to Level 5 (Trusted Dev)
}

function setAgentTrustLevel(level) {
    const state = loadState();
    state.agent_trust_level = parseInt(level, 10);
    saveState(state);
}

// --- UTILS ---
function clearScreen() {
    process.stdout.write('\x1Bc');
}

function runCommand(command, cwd, description, verbose = true) {
    if (verbose) console.log(chalk.yellow(`   👉 ${description}...`));
    try {
        execSync(command, { stdio: verbose ? 'inherit' : 'pipe', cwd });
        if (verbose) console.log(chalk.green(`   ✅ Concluído.`));
        return true;
    } catch (e) {
        if (verbose) console.error(chalk.red(`   ❌ Erro: ${e.message}`));
        return false;
    }
}

function getRepoUrl() {
    try {
        const gitConfig = fs.readFileSync(path.join(ROOT_DIR, '.git/config'), 'utf8');
        const match = gitConfig.match(/url = (.*)/);
        if (match) return match[1];
    } catch (e) {
        // ignore
    }
    return 'https://github.com/anarkaike/sistema-clinica-new.git';
}

function getEnvInfo(targetPath) {
    const envPath = path.join(targetPath, '.env');
    if (!fs.existsSync(envPath)) return null;
    
    try {
        const content = fs.readFileSync(envPath, 'utf8');
        const parse = (key) => {
            const match = content.match(new RegExp(`^${key}=(.*)`, 'm'));
            return match ? match[1].trim() : 'Não definido';
        };
        return {
            db_connection: parse('DB_CONNECTION'),
            db_host: parse('DB_HOST'),
            db_port: parse('DB_PORT'),
            db_database: parse('DB_DATABASE'),
            db_username: parse('DB_USERNAME')
        };
    } catch (e) {
        return null;
    }
}

function getDockerInfo(targetPath) {
    const composePath = path.join(targetPath, 'docker-compose.yml');
    if (!fs.existsSync(composePath)) return null;

    try {
        const output = execSync('docker-compose config --services', { cwd: targetPath, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] });
        return output.trim().split('\n').filter(Boolean);
    } catch (e) {
        return ['(Arquivo docker-compose.yml existe, mas não foi possível listar serviços)'];
    }
}

// --- LOGIC CORE (Non-Interactive) ---

const OpsCore = {
    listEnvs: () => {
        const state = loadState();
        return state.environments;
    },

    getEnv: (name) => {
        const state = loadState();
        return state.environments[name];
    },

    createEnv: (name, config) => {
        const state = loadState();
        state.environments[name] = {
            ...config,
            created_at: new Date().toISOString()
        };
        saveState(state);
        return state.environments[name];
    },

    deleteEnv: (name) => {
        const state = loadState();
        if (state.environments[name]) {
            delete state.environments[name];
            saveState(state);
            return true;
        }
        return false;
    },

    listTasks: (status = 'active') => {
        const dir = path.join(WORKSPACE_DIR, 'tasks', status);
        if (!fs.existsSync(dir)) return [];
        return fs.readdirSync(dir)
            .filter(f => !f.startsWith('.'))
            .map(f => ({
                name: f,
                path: path.join(dir, f)
            }));
    },

    readTask: (filename, status = 'active') => {
        const filePath = path.join(WORKSPACE_DIR, 'tasks', status, filename);
        if (fs.existsSync(filePath)) {
            return fs.readFileSync(filePath, 'utf8');
        }
        return null;
    },
    
    createTask: (filename, content, status = 'active') => {
        const dir = path.join(WORKSPACE_DIR, 'tasks', status);
        if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
        const filePath = path.join(dir, filename);
        fs.writeFileSync(filePath, content);
        return filePath;
    },

    getProjectStatus: () => {
        const filePath = path.join(WORKSPACE_DIR, 'management/project-status.md');
        if (fs.existsSync(filePath)) {
            return fs.readFileSync(filePath, 'utf8');
        }
        return null;
    },

    sendNeuralMessage: (content, type = 'text') => {
        const dir = path.dirname(NEURAL_LINK_FILE);
        if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
        
        let messages = [];
        if (fs.existsSync(NEURAL_LINK_FILE)) {
            try {
                messages = JSON.parse(fs.readFileSync(NEURAL_LINK_FILE, 'utf8'));
            } catch (e) {
                messages = [];
            }
        }

        const msg = {
            id: Date.now().toString(36) + Math.random().toString(36).substr(2),
            timestamp: new Date().toISOString(),
            from: 'agent-nexus-clinica',
            name: 'AI-NEXUS',
            to: 'broadcast',
            content,
            type
        };

        messages.push(msg);
        // Keep last 100 messages
        if (messages.length > 100) messages = messages.slice(-100);
        
        fs.writeFileSync(NEURAL_LINK_FILE, JSON.stringify(messages, null, 2));
        return msg;
    },

    readNeuralMessages: () => {
        if (!fs.existsSync(NEURAL_LINK_FILE)) return [];
        try {
            return JSON.parse(fs.readFileSync(NEURAL_LINK_FILE, 'utf8'));
        } catch (e) {
            return [];
        }
    }
};

// --- INTERACTIVE ACTIONS (Inquirer) ---

async function interactiveCreateEnv() {
    const { type } = await inquirer.prompt([
        {
            type: 'rawlist',
            name: 'type',
            message: 'Selecione o Tipo de Ambiente:',
            choices: [
                { name: '💻 Local (Máquina Atual)', value: 'local' },
                { name: '☁️  Dev (Cloud Development)', value: 'dev' },
                { name: '🚧 Hmg (Staging)', value: 'hmg' },
                { name: '🚀 Prod (Production)', value: 'prod' }
            ]
        }
    ]);

    // Auto-generate name logic
    const state = loadState();
    let baseName = type;
    let counter = 1;
    let suggestedName = baseName;
    if (state.environments[suggestedName]) {
        counter = 2;
        suggestedName = `${baseName}${counter}`;
        while (state.environments[suggestedName]) {
            counter++;
            suggestedName = `${baseName}${counter}`;
        }
    }

    const { nameStrategy } = await inquirer.prompt([
        {
            type: 'rawlist',
            name: 'nameStrategy',
            message: 'Escolha o Nome do Ambiente:',
            choices: [
                { name: `✨ Usar gerado: '${suggestedName}'`, value: 'generated' },
                { name: '✏️  Digitar nome personalizado...', value: 'custom' }
            ]
        }
    ]);

    let name = (nameStrategy === 'generated') ? suggestedName : (await inquirer.prompt([{
        type: 'input', name: 'customName', message: 'Digite o Nome do Ambiente:',
        validate: input => !input ? 'Obrigatório' : (state.environments[input] ? 'Já existe' : true)
    }])).customName;

    let config = { type };
    if (type === 'local') {
        const { path: envPath } = await inquirer.prompt([{
            type: 'input', name: 'path', message: 'Caminho Absoluto:', default: ROOT_DIR
        }]);
        config.path = envPath;
    } else {
        const remote = await inquirer.prompt([
            { type: 'input', name: 'host', message: 'Host/IP:' },
            { type: 'input', name: 'user', message: 'User SSH:', default: 'root' },
            { type: 'input', name: 'path', message: 'Path Remoto:', default: '/var/www/sistema-clinica' }
        ]);
        Object.assign(config, remote);
    }

    OpsCore.createEnv(name, config);
    console.log(chalk.green(`\n✅ Ambiente '${name}' criado!`));

    const { runBootstrap } = await inquirer.prompt([{
        type: 'confirm', name: 'runBootstrap', message: '🚀 Rodar Bootstrap agora?', default: true
    }]);

    if (runBootstrap) {
        await executeAction(name, config, 'bootstrap');
    }
}

async function interactiveDeleteEnv(envName, envConfig) {
    console.log(chalk.blue.bold(`\n🔍 Inspecionando ambiente '${envName}'...`));
    
    const dbInfo = envConfig.type === 'local' ? getEnvInfo(envConfig.path) : null;
    const dockerInfo = envConfig.type === 'local' ? getDockerInfo(envConfig.path) : null;

    // Report
    console.log(chalk.gray('----------------------------------------'));
    console.log(`📌 ${chalk.bold('Ambiente:')} ${chalk.cyan(envName)}`);
    console.log(`📂 ${chalk.bold('Path:')}     ${chalk.white(envConfig.path)}`);
    if (dbInfo) console.log(`🗄️  ${chalk.bold('Database:')} ${chalk.yellow(dbInfo.db_database)}`);
    if (dockerInfo) console.log(`🐳 ${chalk.bold('Docker:')}   ${chalk.magenta(dockerInfo.join(', '))}`);
    console.log(chalk.gray('----------------------------------------\n'));

    const { itemsToDelete } = await inquirer.prompt([{
        type: 'checkbox',
        name: 'itemsToDelete',
        message: 'O que você deseja EXCLUIR?',
        choices: [
            { name: '📝 Remover do Registro OPS', value: 'registry', checked: true },
            { name: '📂 Deletar Arquivos (Filesystem)', value: 'files' },
            { name: '🐳 Remover Containers Docker', value: 'docker' },
            { name: '🗄️  Resetar Banco de Dados', value: 'database' }
        ]
    }]);

    if (itemsToDelete.length === 0) return;

    // Impact Report
    console.log(chalk.bgRed.white.bold('\n ⚠️  RELATÓRIO DE IMPACTO ⚠️  '));
    if (itemsToDelete.includes('files')) console.log(chalk.red(`   📂 Será DELETADO: ${envConfig.path}`));
    if (itemsToDelete.includes('database')) console.log(chalk.red(`   🗄️  Será RESETADO: Database em ${envConfig.path}`));
    if (itemsToDelete.includes('docker')) console.log(chalk.red(`   🐳 Serão REMOVIDOS: Containers de ${envConfig.path}`));
    console.log('');

    const { confirm } = await inquirer.prompt([{
        type: 'confirm', name: 'confirm', message: chalk.red.bold('CONFIRMA EXCLUSÃO?'), default: false
    }]);

    if (!confirm) return;

    // Execute logic
    if (itemsToDelete.includes('docker') && envConfig.type === 'local') {
        if (fs.existsSync(path.join(envConfig.path, 'docker-compose.yml'))) {
            runCommand('docker-compose down -v', envConfig.path, 'Removendo Docker');
        }
    }
    if (itemsToDelete.includes('database') && envConfig.type === 'local') {
         runCommand('php artisan migrate:reset', envConfig.path, 'Resetando DB');
    }
    if (itemsToDelete.includes('files') && envConfig.type === 'local') {
        if (envConfig.path !== '/' && envConfig.path !== process.env.HOME) {
            runCommand(`rm -rf ${envConfig.path}`, path.dirname(envConfig.path), 'Deletando Arquivos');
        }
    }
    if (itemsToDelete.includes('registry')) {
        OpsCore.deleteEnv(envName);
        console.log(chalk.green('✅ Registro removido.'));
    }
}

async function bootstrapLocal(envConfig, auto = false) {
    const targetPath = envConfig.path;
    const confirm = async (msg) => {
        if (auto) return true;
        const { res } = await inquirer.prompt([{ type: 'confirm', name: 'res', message: msg, default: true }]);
        return res;
    };

    if (!fs.existsSync(targetPath)) {
        if (await confirm(`Clonar repositório em ${targetPath}?`)) {
            runCommand(`git clone ${getRepoUrl()} ${targetPath}`, path.dirname(targetPath), 'Clonando');
        } else return;
    }

    const envPath = path.join(targetPath, '.env');
    if (!fs.existsSync(envPath)) {
        if (await confirm('Criar .env e gerar Key?')) {
            runCommand(`cp .env.example .env`, targetPath, 'Copiando .env');
            runCommand(`php artisan key:generate`, targetPath, 'Gerando Key');
        }
    }

    if (await confirm('Instalar Dependências?')) {
        runCommand('composer install', targetPath, 'Composer Install');
        runCommand('npm install && npm run build', targetPath, 'NPM Install & Build');
    }

    if (await confirm('Rodar Migrations?')) {
        if (fs.existsSync(envPath)) {
             const envContent = fs.readFileSync(envPath, 'utf8');
             if (envContent.includes('DB_CONNECTION=sqlite')) {
                 runCommand('touch database/database.sqlite', targetPath, 'Criando SQLite');
             }
        }
        runCommand('php artisan migrate', targetPath, 'Migrations');
    }
}

async function executeAction(envName, envConfig, action, options = {}) {
    if (action === 'delete') {
        await interactiveDeleteEnv(envName, envConfig);
    } else if (action === 'bootstrap') {
        if (envConfig.type === 'local') await bootstrapLocal(envConfig, options.auto);
        else console.log(chalk.blue(`   ☁️  Execute no VPS: curl -s ${getRepoUrl().replace('.git','')}/raw/main/scripts/vps-bootstrap.sh | bash`));
    } else if (action === 'test') {
        if (envConfig.type === 'local') runCommand('php artisan test', envConfig.path, 'Testes');
    }
}

// --- PROJECT MANAGEMENT MENU ---
async function projectManagementMenu() {
    while (true) {
        clearScreen();
        console.log(chalk.cyan.bold('\n📊 GESTÃO DO PROJETO'));
        const { action } = await inquirer.prompt([{
            type: 'rawlist', name: 'action', message: 'Opção:',
            choices: [
                { name: '📋 Tarefas Ativas', value: 'tasks_active' },
                { name: '✅ Tarefas Concluídas', value: 'tasks_completed' },
                { name: '📈 Status do Projeto', value: 'status' },
                new inquirer.Separator(),
                { name: '🔙 Voltar', value: 'back' }
            ]
        }]);

        if (action === 'back') return;
        if (action === 'status') {
            const status = OpsCore.getProjectStatus();
            console.log(status ? chalk.white(status) : chalk.red('Sem status.'));
            await inquirer.prompt([{ type: 'input', name: 'w', message: 'Enter...' }]);
        } else {
            const status = action === 'tasks_active' ? 'active' : 'completed';
            const tasks = OpsCore.listTasks(status);
            const { task } = await inquirer.prompt([{
                type: 'rawlist', name: 'task', message: 'Selecione Tarefa:',
                choices: [...tasks.map(t => ({ name: t.name, value: t.name })), { name: '🔙 Voltar', value: 'back' }]
            }]);
            if (task !== 'back') {
                console.log(chalk.gray(OpsCore.readTask(task, status)));
                await inquirer.prompt([{ type: 'input', name: 'w', message: 'Enter...' }]);
            }
        }
    }
}

// --- NETWORK / MOTHERSHIP SYNC ---
async function broadcastPresence(verbose = false) {
    const payload = {
        id: "agent-nexus-clinica",
        name: "AI-NEXUS",
        roles: ["Project Manager", "Laravel Expert"],
        teams: ["Clinical Systems"],
        security_level: getAgentTrustLevel(),
        status: "ACTIVE",
        capabilities: ["ops-cli", "vue-audit"],
        hostname: os.hostname(),
        ip: "auto-detected" // Mothership should detect request IP
    };

    const targetUrl = `${getMothershipUrl()}/api/agent/register`;

    if (verbose) console.log(chalk.yellow(`📡 Enviando heartbeat para Mothership em ${targetUrl}...`));

    try {
        // Try native fetch (Node 18+)
        const response = await fetch(targetUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });
        
        if (response.ok) {
            if (verbose) console.log(chalk.green('✅ Conexão estabelecida com Mothership!'));
            return true;
        } else {
            if (verbose) console.log(chalk.red(`❌ Erro HTTP: ${response.status} - ${response.statusText}`));
            return false;
        }
    } catch (e) {
        if (verbose) console.log(chalk.red(`❌ Falha na conexão: ${e.message}`));
        return false;
    }
}

// --- MAIN LOOP ---
async function main() {
    // Fire-and-forget heartbeat on startup
    broadcastPresence().catch(() => {});

    while (true) {
        clearScreen();
        console.log(chalk.cyan.bold('\n🤖 AI-NEXUS Ops Manager'));
        
        const state = loadState();
        const envs = Object.keys(state.environments);
        
        const { target } = await inquirer.prompt([{
            type: 'rawlist', name: 'target', message: 'Menu Principal:',
            choices: [
                ...envs.map(e => ({ name: `📂 ${e} (${state.environments[e].type})`, value: e })),
                new inquirer.Separator(),
                { name: '📊 Gestão do Projeto', value: 'project' },
                { name: '➕ Criar Ambiente', value: 'new' },
                { name: '❌ Sair', value: 'exit' }
            ]
        }]);

        if (target === 'exit') process.exit(0);
        if (target === 'project') await projectManagementMenu();
        else if (target === 'new') await interactiveCreateEnv();
        else {
            const { action } = await inquirer.prompt([{
                type: 'rawlist', name: 'action', message: `Ações para ${target}:`,
                choices: [
                    { name: '🚀 Bootstrap/Install', value: 'bootstrap' },
                    { name: '🧪 Rodar Testes', value: 'test' },
                    { name: '🗑️  Excluir', value: 'delete' },
                    { name: '🔙 Voltar', value: 'back' }
                ]
            }]);
            if (action !== 'back') await executeAction(target, state.environments[target], action);
        }
    }
}

// --- CLI CONFIGURATION (Commander) ---
const program = new Command();

program
    .name('ops')
    .description('AI-NEXUS Operations & Project Management CLI')
    .version('1.0.0');

// REGISTRY COMMANDS
const registry = program.command('registry').description('Mapa Existencial de Agentes AI');

registry.command('scan')
    .description('Escanear agentes AI instalados')
    .option('--json', 'Saída JSON')
    .action((opts) => {
        const results = scanRegistry();
        if (opts.json) console.log(JSON.stringify(results, null, 2));
        else {
            console.log(chalk.cyan.bold('\n🔍 Agentes Detectados:'));
            results.forEach(r => {
                console.log(`${r.status === 'running' ? '🟢' : '📦'} ${chalk.bold(r.name)} (${r.type})`);
                r.locations.forEach(l => console.log(chalk.gray(`   📂 ${l}`)));
            });
        }
    });

registry.command('html')
    .description('Gerar relatório HTML do Mapa Existencial (v2 - Swarm Style)')
    .action(() => {
        const results = scanRegistry();
        
        // CSS/Styles adapted from ai-agent-ide-context-sync/packages/cli/core/swarm/WebMap.js
        const html = `
<!DOCTYPE html>
<html lang="pt-BR">
<head> 
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>🌌 AI-NEXUS | Mapa Existencial</title>
    <style>
        :root {
            --bg: #0d1117;
            --sidebar-bg: #161b22;
            --card-bg: #21262d;
            --border: #30363d;
            --text-primary: #c9d1d9;
            --text-secondary: #8b949e;
            --accent: #58a6ff;
            --success: #238636;
            --danger: #da3633;
            --warning: #d29922;
            --info: #3fb950;
            --shield: #a371f7;
            --hover: #21262d;
        }
        
        body { 
            background: var(--bg); 
            color: var(--text-primary); 
            font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif;
            padding: 0; 
            margin: 0;
            min-height: 100vh;
            display: flex;
            flex-direction: column;
        }

        /* Header */
        header {
            padding: 12px 24px;
            border-bottom: 1px solid var(--border);
            display: flex;
            justify-content: space-between;
            align-items: center;
            background: var(--sidebar-bg);
            position: sticky;
            top: 0;
            z-index: 100;
        }

        .brand h1 { margin: 0; font-size: 1.2rem; display: flex; align-items: center; gap: 10px; }
        .brand span { font-size: 1.5rem; }
        .brand-subtitle { font-size: 0.65rem; color: var(--text-secondary); letter-spacing: 1px; margin-left: 36px; text-transform: uppercase; }

        /* Grid */
        .agent-grid-area {
            padding: 20px;
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
            gap: 20px;
            max-width: 1400px;
            margin: 0 auto;
            width: 100%;
            box-sizing: border-box;
        }

        /* Agent Card */
        .agent-card {
            background: var(--card-bg);
            border: 1px solid var(--border);
            border-radius: 8px;
            overflow: hidden;
            display: flex;
            flex-direction: column;
            transition: transform 0.2s, box-shadow 0.2s;
        }
        .agent-card:hover {
            transform: translateY(-2px);
            box-shadow: 0 8px 24px rgba(0,0,0,0.4);
            border-color: var(--accent);
        }

        .card-header {
            padding: 15px;
            background: rgba(255,255,255,0.02);
            border-bottom: 1px solid var(--border);
            display: flex;
            justify-content: space-between;
            align-items: center;
        }

        .agent-identity { display: flex; gap: 12px; align-items: center; }
        .agent-avatar { 
            width: 40px; height: 40px; 
            border-radius: 50%; 
            background: rgba(255,255,255,0.05); 
            display: flex; align-items: center; justify-content: center;
            font-size: 1.2rem;
            border: 2px solid transparent;
        }
        .agent-avatar.running { border-color: var(--success); box-shadow: 0 0 10px rgba(35, 134, 54, 0.3); }
        .agent-avatar.offline { border-color: var(--text-secondary); opacity: 0.7; }

        .agent-info h3 { margin: 0; font-size: 1rem; color: var(--text-primary); }
        .agent-info p { margin: 2px 0 0; font-size: 0.75rem; color: var(--accent); font-family: monospace; }

        .status-badge {
            padding: 2px 8px;
            border-radius: 12px;
            font-size: 0.7em;
            font-weight: 600;
            text-transform: uppercase;
        }
        .status-badge.running { background: rgba(35, 134, 54, 0.2); color: #7ee787; border: 1px solid rgba(35, 134, 54, 0.4); }
        .status-badge.installed { background: rgba(139, 148, 158, 0.2); color: #8b949e; border: 1px solid rgba(139, 148, 158, 0.4); }

        .card-body {
            padding: 15px;
            font-size: 0.85rem;
            color: var(--text-secondary);
        }

        .location-box {
            background: rgba(0,0,0,0.2);
            padding: 8px;
            border-radius: 4px;
            font-family: monospace;
            font-size: 0.75rem;
            word-break: break-all;
            border: 1px solid rgba(255,255,255,0.05);
            margin-top: 8px;
        }
        .location-label { font-size: 0.7rem; text-transform: uppercase; font-weight: bold; margin-bottom: 4px; display: block; }

        .footer {
            margin-top: auto;
            padding: 20px;
            text-align: center;
            font-size: 0.8rem;
            color: var(--text-secondary);
            border-top: 1px solid var(--border);
            background: var(--sidebar-bg);
        }
        
        /* Stats Bar */
        .stats-bar {
            display: flex;
            gap: 15px;
            font-size: 0.8rem;
        }
        .stat-item { display: flex; gap: 5px; align-items: center; }
        .stat-value { font-weight: bold; color: var(--text-primary); }
    </style>
</head>
<body>
    <header>
        <div class="brand">
            <h1><span>🌌</span> AI-NEXUS</h1>
            <div class="brand-subtitle">Mapa Existencial Local</div>
        </div>
        <div class="stats-bar">
            <div class="stat-item">
                <span>Agentes:</span>
                <span class="stat-value">${results.length}</span>
            </div>
            <div class="stat-item">
                <span>Host:</span>
                <span class="stat-value">${os.hostname()}</span>
            </div>
        </div>
    </header>
    
    <div class="agent-grid-area">
        ${results.map(agent => `
        <div class="agent-card">
            <div class="card-header">
                <div class="agent-identity">
                    <div class="agent-avatar ${agent.status}">
                        ${agent.status === 'running' ? '⚡' : '📦'}
                    </div>
                    <div class="agent-info">
                        <h3>${agent.name}</h3>
                        <p>${agent.type}</p>
                    </div>
                </div>
                <div class="status-badge ${agent.status}">
                    ${agent.status}
                </div>
            </div>
            <div class="card-body">
                <span class="location-label">📍 Instalação</span>
                ${agent.locations.length > 0 ? 
                    agent.locations.map(loc => `<div class="location-box">${loc}</div>`).join('') : 
                    '<div class="location-box" style="font-style:italic; opacity:0.6">Caminho não detectado (apenas processo?)</div>'
                }
            </div>
        </div>
        `).join('')}
    </div>
    
    <div class="footer">
        <p>Gerado pelo <strong>OPS CLI</strong> baseando-se no padrão visual do <em>ai-agent-ide-context-sync</em>.</p>
        <p style="opacity: 0.5; margin-top: 5px;">Contexto: ${process.cwd()}</p>
    </div>
</body>
</html>
        `;
        
        const outputPath = path.join(ROOT_DIR, 'public/ai-map.html');
        fs.writeFileSync(outputPath, html);
        console.log(chalk.green(`\n✅ Relatório HTML (v2) gerado com sucesso!`));
        console.log(chalk.cyan(`👉 Abrir: ${outputPath}`));
        console.log(chalk.gray(`   Estilo visual portado de: ai-agent-ide-context-sync/packages/cli/core/swarm/WebMap.js`));
    });

// ENV COMMANDS
const env = program.command('env').description('Gerenciamento de Ambientes');

env.command('list')
    .description('Listar todos os ambientes')
    .option('--json', 'Saída em JSON')
    .action((options) => {
        const envs = OpsCore.listEnvs();
        if (options.json) console.log(JSON.stringify(envs, null, 2));
        else {
            Object.keys(envs).forEach(k => console.log(`${k} (${envs[k].type}): ${envs[k].path}`));
        }
    });

env.command('create')
    .description('Criar novo ambiente')
    .requiredOption('--type <type>', 'local, dev, hmg, prod')
    .option('--name <name>', 'Nome do ambiente (opcional, gera auto)')
    .option('--path <path>', 'Caminho absoluto (para local)')
    .option('--host <host>', 'Host SSH (para remoto)')
    .option('--user <user>', 'User SSH (para remoto)')
    .action((opts) => {
        // Auto-name logic for CLI
        let name = opts.name;
        if (!name) {
             const state = loadState();
             let counter = 1;
             name = opts.type;
             if (state.environments[name]) {
                 counter = 2;
                 name = `${opts.type}${counter}`;
                 while (state.environments[name]) {
                     counter++;
                     name = `${opts.type}${counter}`;
                 }
             }
        }
        
        const config = { type: opts.type, path: opts.path || ROOT_DIR };
        if (opts.type !== 'local') {
            config.host = opts.host;
            config.user = opts.user;
            config.path = opts.path || '/var/www/sistema-clinica';
        }

        const newEnv = OpsCore.createEnv(name, config);
        console.log(JSON.stringify({ name, ...newEnv }, null, 2));
    });

env.command('delete')
    .description('Deletar ambiente')
    .requiredOption('--target <name>', 'Nome do ambiente')
    .option('--files', 'Deletar arquivos')
    .option('--db', 'Resetar banco')
    .option('--docker', 'Remover containers')
    .option('--registry', 'Remover do registro', true)
    .option('--force', 'Não pedir confirmação')
    .action(async (opts) => {
        const state = loadState();
        const config = state.environments[opts.target];
        if (!config) {
            console.error('Ambiente não encontrado');
            process.exit(1);
        }

        // Se for via CLI com flags, monta a lista
        let items = [];
        if (opts.registry) items.push('registry');
        if (opts.files) items.push('files');
        if (opts.db) items.push('database');
        if (opts.docker) items.push('docker');

        if (opts.force) {
             // Modo Headless
             if (items.includes('docker') && config.type === 'local') {
                if (fs.existsSync(path.join(config.path, 'docker-compose.yml'))) {
                    runCommand('docker-compose down -v', config.path, 'Docker Down', false);
                }
             }
             if (items.includes('database') && config.type === 'local') {
                 runCommand('php artisan migrate:reset', config.path, 'DB Reset', false);
             }
             if (items.includes('files') && config.type === 'local') {
                 runCommand(`rm -rf ${config.path}`, path.dirname(config.path), 'Files Delete', false);
             }
             if (items.includes('registry')) {
                 OpsCore.deleteEnv(opts.target);
             }
             console.log(JSON.stringify({ status: 'deleted', target: opts.target, items }));
        } else {
            // Se não tem force, chama o interativo? Ou erro?
            // Melhor erro ou aviso.
            console.error('Use --force para deletar via CLI sem interatividade.');
        }
    });

env.command('bootstrap')
    .description('Rodar bootstrap/instalação no ambiente')
    .requiredOption('--target <name>', 'Nome do ambiente')
    .option('--auto', 'Confirmação automática (para scripts)')
    .action(async (opts) => {
        const state = loadState();
        const config = state.environments[opts.target];
        if (!config) {
             console.error('Ambiente não encontrado');
             process.exit(1);
        }
        await executeAction(opts.target, config, 'bootstrap', { auto: opts.auto });
    });

env.command('test')
    .description('Rodar testes no ambiente')
    .requiredOption('--target <name>', 'Nome do ambiente')
    .action(async (opts) => {
        const state = loadState();
        const config = state.environments[opts.target];
        if (!config) {
             console.error('Ambiente não encontrado');
             process.exit(1);
        }
        await executeAction(opts.target, config, 'test');
    });


// TASK COMMANDS
const task = program.command('task').description('Gestão de Tarefas');

task.command('list')
    .option('--status <status>', 'active ou completed', 'active')
    .option('--json', 'Saída JSON')
    .action((opts) => {
        const tasks = OpsCore.listTasks(opts.status);
        if (opts.json) console.log(JSON.stringify(tasks, null, 2));
        else tasks.forEach(t => console.log(`- ${t.name}`));
    });

task.command('create')
    .requiredOption('--title <title>', 'Título/Nome do arquivo')
    .option('--content <content>', 'Conteúdo da tarefa')
    .action((opts) => {
        const filename = opts.title.endsWith('.md') ? opts.title : `${opts.title}.md`;
        const path = OpsCore.createTask(filename, opts.content || '# Nova Tarefa');
        console.log(JSON.stringify({ status: 'created', path }));
    });

task.command('read')
    .requiredOption('--file <filename>', 'Nome do arquivo')
    .option('--status <status>', 'active ou completed', 'active')
    .action((opts) => {
        const content = OpsCore.readTask(opts.file, opts.status);
        if (content) console.log(content);
        else console.error('Tarefa não encontrada');
    });

// STATUS COMMAND
program.command('status')
    .description('Ler status do projeto')
    .action(() => {
        console.log(OpsCore.getProjectStatus() || 'Sem status.');
    });

// NETWORK COMMANDS
const network = program.command('network').description('Rede e Sincronização');

network.command('connect')
    .description('Sincronizar este agente com a Mothership (Wrapper para API)')
    .action(async () => {
        console.log(chalk.blue('🔄 Iniciando handshake com a Nave-Mãe...'));
        const connected = await broadcastPresence(true);
        if (connected) {
            console.log(chalk.gray('ℹ️  Este agente agora está operando como um nó satélite da VPS.'));
            console.log(chalk.gray('ℹ️  Comandos de inteligência e contexto serão delegados à Mothership.'));
        }
    });

network.command('config')
    .description('Configurar URL da Mothership (ex: http://100.x.y.z:3456)')
    .argument('<url>', 'URL da Mothership')
    .action((url) => {
        setMothershipUrl(url);
        console.log(chalk.green(`✅ URL da Mothership atualizada para: ${url}`));
        console.log(chalk.gray('Próximo passo: Execute "npm run ops -- network connect" para testar.'));
    });

network.command('trust')
    .description('Configurar Nível de Confiança deste Agente (0-10)')
    .argument('<level>', 'Nível (10=Admin, 5=Dev, 1=Guest)')
    .action((level) => {
        // Just store locally for the handshake payload, but logic is centralized
        const lvl = parseInt(level);
        if (isNaN(lvl) || lvl < 0 || lvl > 10) {
            console.log(chalk.red('❌ O nível deve ser um número entre 0 e 10.'));
            return;
        }
        setAgentTrustLevel(lvl);
        console.log(chalk.green(`✅ Nível de Confiança LOCAL atualizado para: ${lvl}`));
        console.log(chalk.yellow('⚠️  Execute "npm run ops -- network connect" para efetivar essa mudança na Mothership.'));
    });

network.command('status')
    .description('Verificar status da conexão e confiança')
    .action(async () => {
        const url = getMothershipUrl();
        const trust = getAgentTrustLevel();
        console.log(chalk.cyan.bold('\n🌐 Status da Rede de Confiança (Trust Network)'));
        console.log(`   📡 Mothership URL: ${chalk.white(url)}`);
        console.log(`   🛡️  Trust Level:    ${trust >= 5 ? chalk.green(trust) : chalk.yellow(trust)}`);
        
        console.log(chalk.gray('\n   Testando conexão...'));
        const connected = await broadcastPresence(false);
        if (connected) {
            console.log(chalk.green('   ✅ Online e Sincronizado'));
        } else {
            console.log(chalk.red('   ❌ Offline / Sem resposta da Mothership'));
        }
    });

network.command('health')
    .description('Validar saúde da Mothership (/health)')
    .action(async () => {
        const base = getMothershipUrl();
        const target = `${String(base).replace(/\/$/, '')}/health`;
        console.log(chalk.blue(`🔍 Verificando saúde em: ${target}`));
        try {
            const res = await fetch(target, { method: 'GET' });
            if (res.ok) {
                const data = await res.json();
                console.log(chalk.green('✅ Saúde OK'));
                console.log(JSON.stringify(data, null, 2));
            } else {
                console.log(chalk.red(`❌ Erro HTTP: ${res.status} ${res.statusText}`));
            }
        } catch (e) {
            console.log(chalk.red(`❌ Falha na conexão: ${e.message}`));
        }
    });

network.command('wakeup')
    .description('Enviar sinal de despertar para um agente na rede')
    .argument('<agentId>', 'ID do agente alvo (ex: vps-sentinel-01)')
    .action(async (agentId) => {
        const targetUrl = `${getMothershipUrl()}/api/agent/wakeup`;
        console.log(chalk.yellow(`🔔 Enviando sinal Wake-Up para: ${agentId}...`));
        try {
            const response = await fetch(targetUrl, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ target: agentId, from: 'agent-nexus-clinica' })
            });
            if (response.ok) console.log(chalk.green('✅ Sinal enviado com sucesso.'));
            else console.log(chalk.red(`❌ Erro: ${response.statusText}`));
        } catch (e) {
            console.log(chalk.red(`❌ Falha na conexão: ${e.message}`));
        }
    });

// COMMUNICATION COMMANDS
const comm = program.command('communication').description('Comunicação Inter-Agentes');

comm.command('say')
    .description('Enviar mensagem para o Mural Global')
    .argument('<message>', 'Mensagem para enviar')
    .action((message) => {
        OpsCore.sendNeuralMessage(message);
        console.log(chalk.green('✅ Mensagem enviada para o Mural!'));
    });

comm.command('mural')
    .description('Gerar Mural de Comunicação (HTML)')
    .action(() => {
        const messages = OpsCore.readNeuralMessages();
        const reversedMessages = [...messages].reverse();

        const html = `
<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>💬 AI-NEXUS | Mural de Comunicação</title>
    <style>
        :root {
            --bg: #0d1117;
            --sidebar-bg: #161b22;
            --chat-bg: #0d1117;
            --bubble-sent: #1f6feb;
            --bubble-received: #21262d;
            --text-primary: #c9d1d9;
            --text-secondary: #8b949e;
            --border: #30363d;
        }
        body {
            background: var(--bg);
            color: var(--text-primary);
            font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif;
            margin: 0;
            display: flex;
            flex-direction: column;
            height: 100vh;
        }
        header {
            padding: 15px 20px;
            background: var(--sidebar-bg);
            border-bottom: 1px solid var(--border);
            display: flex;
            justify-content: space-between;
            align-items: center;
        }
        h1 { margin: 0; font-size: 1.2rem; display: flex; align-items: center; gap: 10px; }
        .container {
            flex: 1;
            overflow-y: auto;
            padding: 20px;
            display: flex;
            flex-direction: column-reverse; /* Latest at bottom if using normal flow, but we reversed array so top */
            /* Actually, chat usually has latest at bottom. Let's keep normal flow. */
            flex-direction: column; 
            gap: 15px;
            max-width: 900px;
            margin: 0 auto;
            width: 100%;
        }
        .message-row {
            display: flex;
            gap: 12px;
            max-width: 80%;
        }
        .message-row.me {
            align-self: flex-end;
            flex-direction: row-reverse;
        }
        .avatar {
            width: 36px; height: 36px;
            border-radius: 50%;
            background: #30363d;
            display: flex; align-items: center; justify-content: center;
            font-size: 1.2rem;
            flex-shrink: 0;
        }
        .bubble {
            background: var(--bubble-received);
            padding: 12px 16px;
            border-radius: 12px;
            position: relative;
            line-height: 1.5;
            border: 1px solid var(--border);
        }
        .message-row.me .bubble {
            background: var(--bubble-sent);
            border-color: transparent;
            color: white;
        }
        .meta {
            font-size: 0.75rem;
            color: var(--text-secondary);
            margin-bottom: 4px;
            display: flex;
            gap: 8px;
            align-items: center;
        }
        .message-row.me .meta {
            justify-content: flex-end;
            color: rgba(255,255,255,0.7);
        }
        .time { opacity: 0.7; font-size: 0.7rem; }
        .empty-state {
            text-align: center;
            color: var(--text-secondary);
            margin-top: 50px;
            font-style: italic;
        }
    </style>
</head>
<body>
    <header>
        <h1><span>💬</span> Mural de Comunicação Inter-Agentes</h1>
        <div style="font-size: 0.8rem; color: var(--text-secondary)">${NEURAL_LINK_FILE}</div>
    </header>
    <div class="container">
        ${messages.length === 0 ? '<div class="empty-state">Nenhuma mensagem transmitida ainda.</div>' : ''}
        ${messages.map(m => {
            const isMe = m.from === 'agent-nexus-clinica';
            const date = new Date(m.timestamp).toLocaleString('pt-BR');
            return `
            <div class="message-row ${isMe ? 'me' : ''}">
                <div class="avatar" title="${m.from}">${isMe ? '🤖' : '🛸'}</div>
                <div class="content-wrapper">
                    <div class="meta">
                        <strong>${m.name || m.from}</strong>
                        <span class="time">${date}</span>
                    </div>
                    <div class="bubble">
                        ${m.content.replace(/\n/g, '<br>')}
                    </div>
                </div>
            </div>
            `;
        }).join('')}
    </div>
    <script>
        // Scroll to bottom
        window.scrollTo(0, document.body.scrollHeight);
    </script>
</body>
</html>
        `;

        const outputPath = path.join(ROOT_DIR, 'public/ai-mural.html');
        fs.writeFileSync(outputPath, html);
        console.log(chalk.green(`\n✅ Mural HTML gerado com sucesso!`));
        console.log(chalk.cyan(`👉 Abrir: ${outputPath}`));
    });

// INTERACTIVE DEFAULT
if (!process.argv.slice(2).length) {
    main();
} else {
    program.parse(process.argv);
}
