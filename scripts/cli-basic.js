#!/usr/bin/env node

/**
 * AI-Doc CLI - Interface básica sem dependências complexas
 * 
 * Uso: npm run ai:cli
 */

const fs = require('fs');
const path = require('path');
const readline = require('readline');

// Simple colors for terminal
const colors = {
  reset: '\x1b[0m',
  bright: '\x1b[1m',
  red: '\x1b[31m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  magenta: '\x1b[35m',
  cyan: '\x1b[36m',
  white: '\x1b[37m'
};

// Simple color function
function colorize(text, color) {
  return `${colors[color]}${text}${colors.reset}`;
}

// Configuração
const CONFIG = {
  tasksDir: path.join(process.cwd(), '.ai-doc/tasks'),
  sprintActive: null,
};

// Helper functions
function listTasks() {
  const tasksDir = path.join(process.cwd(), '.ai-doc/tasks/33--in-dev');
  if (!fs.existsSync(tasksDir)) {
    return [];
  }
  
  return fs.readdirSync(tasksDir)
    .filter(file => file.endsWith('.md'))
    .map(file => {
      const content = fs.readFileSync(path.join(tasksDir, file), 'utf8');
      const title = content.match(/title:\s*(.+)/)?.[1] || file;
      const status = content.match(/status:\s*(.+)/)?.[1] || 'unknown';
      return { file, title, status };
    });
}

function createTask() {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
  });

  console.log(colorize('\n🚀 Criar nova task\n', 'cyan'));

  rl.question('Título da task: ', (title) => {
    if (!title.trim()) {
      console.log(colorize('Título é obrigatório!\n', 'red'));
      rl.close();
      mainMenu();
      return;
    }

    console.log('\nTipo da task:');
    console.log('1. Feature (nova funcionalidade)');
    console.log('2. Bug Fix (correção de bug)');
    console.log('3. Analysis (análise técnica)');
    console.log('4. Auto Evolution (evolução do sistema)');
    
    rl.question('\nEscolha (1-4): ', (typeChoice) => {
      const types = {
        '1': 'feature',
        '2': 'bug-fix',
        '3': 'analysis',
        '4': 'ae'
      };
      const type = types[typeChoice] || 'feature';

      console.log('\nPrioridade:');
      console.log('1. Alta');
      console.log('2. Média');
      console.log('3. Baixa');
      
      rl.question('\nEscolha (1-3): ', (priorityChoice) => {
        const priorities = {
          '1': 'high',
          '2': 'medium',
          '3': 'low'
        };
        const priority = priorities[priorityChoice] || 'medium';

        rl.question('Descrição (opcional): ', (description) => {
          const timestamp = new Date().toISOString().slice(0, 10).replace(/-/g, '');
          const filename = `AI-JIRAYA--TASK-${timestamp}-${title.toLowerCase().replace(/\s+/g, '-')}.md`;
          const filepath = path.join(CONFIG.tasksDir, '33--in-dev', filename);
          
          const template = `---
type: task-${type}
title: ${title}
subtitle: ${description || ''}
description: ${description || ''}
author: AI-JIRAYA
status: in_progress
sprint: SPRINT-2025-W05
epic: EPIC-KERNEL-V2
team: TEAM-BACKEND
estimation:
  complexity: M
  effort_real: 8h
  effort_client: 12h
  confidence: 85%
tags:
  - ${type}
---

## 🎯 Objetivo

${description || 'Descrição da task'}

---

## 🛠 Plano de Implementação

### 1. Análise
- [ ] Entender requisitos
- [ ] Definir escopo

### 2. Desenvolvimento
- [ ] Implementar solução
- [ ] Escrever testes

### 3. Validação
- [ ] Testar funcionalidade
- [ ] Revisar código

---

## 📜 Histórico

| Data | Autor | Evento |
|:---|:---|:---|
| ${new Date().toISOString().slice(0, 10)} | AI-JIRAYA | Task criada |
`;

          fs.writeFileSync(filepath, template);
          console.log(colorize(`✓ Task criada: ${filename}`, 'green'));
          rl.close();
          mainMenu();
        });
      });
    });
  });
}

function searchContent() {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
  });

  rl.question('Buscar por: ', (query) => {
    if (!query.trim()) {
      console.log(colorize('Termo de busca é obrigatório!\n', 'red'));
      rl.close();
      mainMenu();
      return;
    }

    console.log(colorize('\n🔍 Buscando conteúdo...', 'blue'));
    
    // Simulação de busca
    setTimeout(() => {
      console.log(colorize('✓ Busca concluída', 'green'));
      console.log(colorize(`\n🔍 Resultados para "${query}":\n`, 'blue'));
      console.log(colorize('(Implementação de busca real viria aqui)\n', 'gray'));
      rl.close();
      mainMenu();
    }, 1000);
  });
}

function showHelp() {
  console.log(colorize(`
🤖 AI-Doc CLI v2.0 - Ajuda

Comandos disponíveis:
• 1 - Criar nova task
• 2 - Listar tasks em progresso
• 3 - Buscar conteúdo
• 4 - Validar estrutura
• 5 - Ajuda
• 6 - Sair

Modo conversacional:
Digite comandos em linguagem natural como:
"criar uma task para novo recurso"
"listar tasks em progresso"
"buscar sobre docker"
`, 'blue'));
  mainMenu();
}

function validateStructure() {
  console.log(colorize('\n🔍 Validando estrutura...', 'blue'));
  
  // Validações básicas
  const checks = [
    { name: 'Diretório .ai-doc', check: fs.existsSync('.ai-doc') },
    { name: 'Diretório tasks', check: fs.existsSync('.ai-doc/tasks') },
    { name: 'Diretório ids', check: fs.existsSync('.ai-doc/ids') },
    { name: 'Package.json', check: fs.existsSync('package.json') }
  ];
  
  setTimeout(() => {
    const allValid = checks.every(c => c.check);
    
    if (allValid) {
      console.log(colorize('✓ Estrutura válida!', 'green'));
    } else {
      console.log(colorize('✗ Problemas encontrados:', 'red'));
      checks.filter(c => !c.check).forEach(c => {
        console.log(colorize(`  ✗ ${c.name}`, 'red'));
      });
    }
    
    mainMenu();
  }, 1000);
}

function listTasksMenu() {
  const tasks = listTasks();
  
  if (tasks.length === 0) {
    console.log(colorize('\nNenhuma task em progresso encontrada.\n', 'yellow'));
    mainMenu();
    return;
  }
  
  console.log(colorize(`\n📋 Tasks em Progresso (${tasks.length}):\n`, 'blue'));
  
  tasks.forEach((task, index) => {
    const statusColor = task.status === 'done' ? 'green' : 
                      task.status === 'in_progress' ? 'yellow' : 'gray';
    console.log(`${index + 1}. ${colorize(task.title, statusColor)} (${colorize(task.file, 'gray')})`);
  });
  
  console.log();
  mainMenu();
}

function mainMenu() {
  console.log(colorize('\n🤖 AI-Doc CLI v2.0\n', 'cyan'));
  
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
  });

  console.log('O que você gostaria de fazer?');
  console.log('1. 📝 Criar nova task');
  console.log('2. 📋 Listar tasks em progresso');
  console.log('3. 🔍 Buscar conteúdo');
  console.log('4. ✅ Validar estrutura');
  console.log('5. ❓ Ajuda');
  console.log('6. 👋 Sair');
  
  rl.question('\nEscolha uma opção (1-6): ', (choice) => {
    rl.close();
    
    switch (choice) {
      case '1':
        createTask();
        break;
      case '2':
        listTasksMenu();
        break;
      case '3':
        searchContent();
        break;
      case '4':
        validateStructure();
        break;
      case '5':
        showHelp();
        break;
      case '6':
        console.log(colorize('\n👋 Até logo!\n', 'green'));
        process.exit(0);
      default:
        console.log(colorize('\nOpção inválida! Tente novamente.\n', 'red'));
        mainMenu();
    }
  });
}

// Inicialização
if (require.main === module) {
  mainMenu();
}

module.exports = {
  main: mainMenu,
  listTasks,
  createTask,
  searchContent,
  validateStructure
};
