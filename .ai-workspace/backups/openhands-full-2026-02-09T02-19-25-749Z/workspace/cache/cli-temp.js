#!/usr/bin/env node
/**
 * AI-DOC CLI v2.0.0
 * Sistema de gerenciamento do AI Kernel 2.0
 */

const fs = require('fs');
const path = require('path');
const os = require('os');

// Paths globais
const KERNEL_PATH = path.join(os.homedir(), '.ai-doc', 'kernel');
const SOUL_PATH = path.join(os.homedir(), '.ai-doc', 'soul');
const WORKSPACE_NAME = '.ai-workspace';

// Cores para output
const c = {
  reset: '\x1b[0m', bright: '\x1b[1m', dim: '\x1b[2m',
  green: '\x1b[32m', yellow: '\x1b[33m', blue: '\x1b[34m',
  magenta: '\x1b[35m', cyan: '\x1b[36m', red: '\x1b[31m'
};

const log = (msg, color = 'reset') => console.log(`${c[color]}${msg}${c.reset}`);
const logSection = (title) => { console.log(); log(`=== ${title} ===`, 'bright'); };

// Helpers
function findWorkspace() {
  let dir = process.cwd();
  while (dir !== path.dirname(dir)) {
    const wsPath = path.join(dir, WORKSPACE_NAME);
    if (fs.existsSync(wsPath)) return wsPath;
    dir = path.dirname(dir);
  }
  return null;
}

function countFiles(dir) {
  let count = 0;
  if (fs.existsSync(dir)) {
    fs.readdirSync(dir, { withFileTypes: true }).forEach(entry => {
      if (entry.isFile()) count++;
      else if (entry.isDirectory()) count += countFiles(path.join(dir, entry.name));
    });
  }
  return count;
}

function listDir(dir) {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir, { withFileTypes: true })
    .filter(e => e.isDirectory() || e.name.endsWith('.md'))
    .map(e => e.name.replace('.md', ''));
}

// ===== COMANDOS =====

const commands = {
  init: () => {
    const wsPath = path.join(process.cwd(), WORKSPACE_NAME);
    if (fs.existsSync(wsPath)) {
      log('Workspace já existe neste diretório', 'yellow');
      return;
    }
    log('Inicializando AI Workspace...', 'cyan');
    const dirs = [
      'personas', 'tasks/active', 'tasks/archive',
      'memory/decisions', 'memory/patterns',
      'analysis/scans', 'analysis/findings',
      'scrum/daily', 'scrum/weekly', 'scrum/monthly',
      'reports', 'changelog', 'queue/inbox', 'queue/playlist',
      'coffee-break', 'sessions', 'cache/compiled', 'cache/embeddings'
    ];
    dirs.forEach(dir => fs.mkdirSync(path.join(wsPath, dir), { recursive: true }));
    const config = `version: "2.0.0"
project:
  name: "${path.basename(process.cwd())}"
  created_at: "${new Date().toISOString().split('T')[0]}"
kernel:
  path: "~/.ai-doc/kernel"
  version: "2.0.0-alpha.1"
`;
    fs.writeFileSync(path.join(wsPath, 'config.yaml'), config);
    log('Workspace inicializado!', 'green');
  },

  status: () => {
    logSection('AI KERNEL');
    if (fs.existsSync(KERNEL_PATH)) {
      const pkg = JSON.parse(fs.readFileSync(path.join(KERNEL_PATH, 'package.json')));
      log(`   Versão: ${pkg.version}`, 'green');
      log(`   Path: ${KERNEL_PATH}`, 'cyan');
      log(`   Módulos: ${pkg.modules.length}`, 'blue');
    } else {
      log('   Kernel não encontrado', 'red');
    }
    logSection('AI SOUL');
    if (fs.existsSync(SOUL_PATH)) {
      log(`   Path: ${SOUL_PATH}`, 'green');
      log('   Status: Ativo', 'green');
    } else {
      log('   Soul não encontrado', 'red');
    }
    logSection('AI WORKSPACE');
    const wsPath = findWorkspace();
    if (wsPath) {
      log(`   Path: ${wsPath}`, 'green');
      log(`   Tasks: ${countFiles(path.join(wsPath, 'tasks'))}`, 'blue');
      log(`   Personas: ${countFiles(path.join(wsPath, 'personas'))}`, 'blue');
      log(`   Analysis: ${countFiles(path.join(wsPath, 'analysis'))}`, 'blue');
    } else {
      log('   Nenhum workspace encontrado', 'yellow');
    }
    console.log();
  },

  module: (args) => {
    const subCmd = args[0];
    const modulesPath = path.join(KERNEL_PATH, 'modules');
    if (subCmd === 'list') {
      logSection('MÓDULOS DO KERNEL');
      listDir(modulesPath).forEach(m => log(`   - ${m}`, 'cyan'));
    } else {
      log('Uso: ai-doc module list', 'yellow');
    }
  },

  identity: (args) => {
    const subCmd = args[0];
    const wsPath = findWorkspace();
    if (!wsPath) { log('Nenhum workspace encontrado', 'red'); return; }
    const personasPath = path.join(wsPath, 'personas');
    
    if (subCmd === 'list') {
      logSection('PERSONAS DO WORKSPACE');
      const personas = listDir(personasPath).filter(p => p.startsWith('AI-') || p.startsWith('HUMAN-'));
      personas.forEach(p => log(`   - ${p}`, 'cyan'));
      if (personas.length === 0) log('   Nenhuma persona encontrada', 'dim');
    } else if (subCmd === 'create') {
      const name = args[1];
      if (!name) { log('Uso: ai-doc identity create <NOME>', 'yellow'); return; }
      const fullName = name.startsWith('AI-') ? name : `AI-${name.toUpperCase()}`;
      const filePath = path.join(personasPath, `${fullName}.md`);
      if (fs.existsSync(filePath)) { log(`Persona ${fullName} já existe`, 'yellow'); return; }
      const template = `---
title: ${fullName}
type: ai-agent
updated: ${new Date().toISOString()}
---

# ${fullName}

## Daily
- **De onde vim**: -
- **Onde estou**: Acabou de ser criado
- **Para onde vou**: Aguardando primeira tarefa

## Especialidades
- (definir)

## Personalidade
- (definir)
`;
      fs.writeFileSync(filePath, template);
      log(`Persona ${fullName} criada!`, 'green');
    } else {
      log('Uso: ai-doc identity <list|create> [nome]', 'yellow');
    }
  },

  soul: (args) => {
    const subCmd = args[0];
    if (subCmd === 'status') {
      logSection('AI SOUL');
      if (fs.existsSync(SOUL_PATH)) {
        const experienceDir = path.join(SOUL_PATH, 'experience');
        const stacks = listDir(experienceDir);
        log(`   Stacks com experiência: ${stacks.length}`, 'cyan');
        stacks.forEach(s => log(`     - ${s}`, 'blue'));
        log(`   Insights: ${countFiles(path.join(SOUL_PATH, 'insights'))} arquivos`, 'cyan');
      }
    } else {
      log('Uso: ai-doc soul status', 'yellow');
    }
  },

  sync: () => {
    const wsPath = findWorkspace();
    if (!wsPath) { log('Nenhum workspace encontrado', 'red'); return; }
    const projectRoot = path.dirname(wsPath);
    log('Sincronizando com IDEs...', 'cyan');
    const ides = {
      cursor: '.cursorrules',
      copilot: '.github/copilot-instructions.md',
      windsurf: '.windsurfrules'
    };
    Object.entries(ides).forEach(([ide, file]) => {
      const exists = fs.existsSync(path.join(projectRoot, file));
      log(`   ${exists ? '[OK]' : '[!]'} ${ide}: ${file}`, exists ? 'green' : 'yellow');
    });
  },

  build: () => {
    const wsPath = findWorkspace();
    if (!wsPath) { log('Nenhum workspace encontrado', 'red'); return; }
    
    const projectRoot = path.dirname(wsPath);
    const now = new Date().toISOString();
    
    log('Compilando instruções...', 'cyan');
    
    let projectName = path.basename(projectRoot);
    const configPath = path.join(wsPath, 'config.yaml');
    if (fs.existsSync(configPath)) {
      const config = fs.readFileSync(configPath, 'utf-8');
      const match = config.match(/name:\s*"?([^"\n]+)"?/);
      if (match) projectName = match[1];
    }
    
    const header = `# AI Instructions - ${projectName}
# Gerado pelo AI-DOC Kernel v2.0
# Data: ${now}

`;

    let instructions = [];
    const modulesPath = path.join(KERNEL_PATH, 'modules');
    const moduleOrder = ['core', 'identity', 'memory', 'tasks', 'analysis'];
    
    moduleOrder.forEach(modName => {
      const instructionFile = path.join(modulesPath, modName, 'instruction.md');
      if (fs.existsSync(instructionFile)) {
        let content = fs.readFileSync(instructionFile, 'utf-8');
        content = content.replace(/^---[\s\S]*?---\n*/, '');
        instructions.push(`## Módulo: ${modName.toUpperCase()}\n\n${content}`);
      }
    });
    
    const stacksPath = path.join(modulesPath, 'integrations', 'stacks');
    if (fs.existsSync(stacksPath)) {
      fs.readdirSync(stacksPath).filter(f => f.endsWith('.md')).forEach(file => {
        let content = fs.readFileSync(path.join(stacksPath, file), 'utf-8');
        content = content.replace(/^---[\s\S]*?---\n*/, '');
        instructions.push(`## Stack: ${file.replace('.md', '').toUpperCase()}\n\n${content}`);
      });
    }
    
    const finalContent = header + instructions.join('\n\n---\n\n');
    
    const targets = [
      { name: 'cursor', file: '.cursorrules' },
      { name: 'copilot', file: '.github/copilot-instructions.md' },
      { name: 'windsurf', file: '.windsurfrules' }
    ];
    
    targets.forEach(({ name, file }) => {
      const targetPath = path.join(projectRoot, file);
      const dir = path.dirname(targetPath);
      if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
      fs.writeFileSync(targetPath, finalContent);
      log(`   [OK] ${file}`, 'green');
    });
    
    const cachePath = path.join(wsPath, 'cache', 'compiled', 'ai-instructions.md');
    fs.writeFileSync(cachePath, finalContent);
    log(`   [OK] cache/compiled/ai-instructions.md`, 'green');
    
    console.log();
    log('Build concluído!', 'green');
  },

  upgrade: () => {
    log('Verificando atualizações...', 'cyan');
    if (fs.existsSync(KERNEL_PATH)) {
      const pkg = JSON.parse(fs.readFileSync(path.join(KERNEL_PATH, 'package.json')));
      log(`   Versão atual: ${pkg.version}`, 'blue');
    }
  },

  help: () => {
    console.log(`
AI-DOC CLI v2.0.0

Uso:
  ai-doc <comando> [opções]

Comandos:
  init              Inicializa workspace
  status            Mostra status do sistema
  build             Compila instruções para IDEs
  sync              Verifica sincronização
  module list       Lista módulos do kernel
  identity list     Lista personas
  identity create   Cria nova persona
  soul status       Mostra status do Soul
  upgrade           Verifica atualizações

Exemplos:
  ai-doc init
  ai-doc build
  ai-doc identity create SAKURA
`);
  }
};

// ===== MAIN =====
const args = process.argv.slice(2);
const cmd = args[0] || 'help';
if (commands[cmd]) commands[cmd](args.slice(1));
else { log(`Comando desconhecido: ${cmd}`, 'red'); commands.help(); }
