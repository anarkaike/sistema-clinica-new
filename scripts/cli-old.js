#!/usr/bin/env node

/**
 * AI-Doc CLI - Interface interativa com modo conversacional
 * 
 * Uso: npm run ai:cli
 */

const inquirer = require('inquirer');
const chalk = require('chalk');
const ora = require('ora');
const fs = require('fs');
const path = require('path');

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
  console.log(chalk.blue('\n🚀 Criar nova task\n'));
  
  return inquirer.prompt([
    {
      type: 'input',
      name: 'title',
      message: 'Título da task:',
      validate: input => input.trim() !== '' || 'Título é obrigatório'
    },
    {
      type: 'list',
      name: 'type',
      message: 'Tipo da task:',
      choices: [
        { name: 'Feature (nova funcionalidade)', value: 'feature' },
        { name: 'Bug Fix (correção de bug)', value: 'bug-fix' },
        { name: 'Analysis (análise técnica)', value: 'analysis' },
        { name: 'Auto Evolution (evolução do sistema)', value: 'ae' }
      ]
    },
    {
      type: 'list',
      name: 'priority',
      message: 'Prioridade:',
      choices: [
        { name: 'Alta', value: 'high' },
        { name: 'Média', value: 'medium' },
        { name: 'Baixa', value: 'low' }
      ]
    },
    {
      type: 'input',
      name: 'description',
      message: 'Descrição (opcional):'
    }
  ]).then(answers => {
    const timestamp = new Date().toISOString().slice(0, 10).replace(/-/g, '');
    const filename = `AI-JIRAYA--TASK-${timestamp}-${answers.title.toLowerCase().replace(/\s+/g, '-')}.md`;
    const filepath = path.join(CONFIG.tasksDir, '33--in-dev', filename);
    
    const template = `---
type: task-${answers.type}
title: ${answers.title}
subtitle: ${answers.description || ''}
description: ${answers.description || ''}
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
  - ${answers.type}
---

## 🎯 Objetivo

${answers.description || 'Descrição da task'}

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
    console.log(chalk.green(`✓ Task criada: ${filename}`));
    main();
  });
}

function searchContent() {
  return inquirer.prompt([
    {
      type: 'input',
      name: 'query',
      message: 'Buscar por:',
      validate: input => input.trim() !== '' || 'Termo de busca é obrigatório'
    }
  ]).then(({ query }) => {
    const spinner = ora('Buscando conteúdo...').start();
    
    // Simulação de busca (implementação real usaria fuse.js)
    setTimeout(() => {
      spinner.succeed();
      console.log(chalk.blue(`\n🔍 Resultados para "${query}":\n`));
      console.log(chalk.gray('(Implementação de busca real viria aqui)\n'));
      main();
    }, 1000);
  });
}

function showHelp() {
  console.log(chalk.blue(`
🤖 AI-Doc CLI v2.0 - Ajuda

Comandos disponíveis:
• create-task    - Criar nova task
• list-tasks     - Listar tasks em progresso
• search         - Buscar conteúdo
• validate       - Validar estrutura
• sprint         - Gerenciar sprints
• help           - Mostrar esta ajuda

Modo conversacional:
Digite comandos em linguagem natural como:
"criar uma task para novo recurso"
"listar tasks em progresso"
"buscar sobre docker"
`);
  main();
}

function validateStructure() {
  const spinner = ora('Validando estrutura...').start();
  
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
      spinner.succeed('Estrutura válida!');
    } else {
      spinner.fail('Problemas encontrados:');
      checks.filter(c => !c.check).forEach(c => {
        console.log(chalk.red(`  ✗ ${c.name}`));
      });
    }
    
    main();
  }, 1000);
}

function mainMenu() {
  console.log(chalk.cyan('\n🤖 AI-Doc CLI v2.0\n'));
  
  return inquirer.prompt([
    {
      type: 'list',
      name: 'action',
      message: 'O que você gostaria de fazer?',
      choices: [
        { name: '📝 Criar nova task', value: 'create-task' },
        { name: '📋 Listar tasks em progresso', value: 'list-tasks' },
        { name: '🔍 Buscar conteúdo', value: 'search' },
        { name: '✅ Validar estrutura', value: 'validate' },
        { name: '❓ Ajuda', value: 'help' },
        { name: '👋 Sair', value: 'exit' }
      ]
    }
  ]).then(({ action }) => {
    switch (action) {
      case 'create-task':
        createTask();
        break;
      case 'list-tasks':
        listTasksMenu();
        break;
      case 'search':
        searchContent();
        break;
      case 'validate':
        validateStructure();
        break;
      case 'help':
        showHelp();
        break;
      case 'exit':
        console.log(chalk.green('\n👋 Até logo!\n'));
        process.exit(0);
    }
  });
}

function listTasksMenu() {
  const tasks = listTasks();
  
  if (tasks.length === 0) {
    console.log(chalk.yellow('\nNenhuma task em progresso encontrada.\n'));
    main();
    return;
  }
  
  console.log(chalk.blue(`\n📋 Tasks em Progresso (${tasks.length}):\n`));
  
  tasks.forEach((task, index) => {
    const statusColor = task.status === 'done' ? chalk.green : 
                      task.status === 'in_progress' ? chalk.yellow : chalk.gray;
    console.log(`${index + 1}. ${statusColor(task.title)} (${chalk.gray(task.file)})`);
  });
  
  console.log();
  main();
}

// Conversational mode (placeholder)
function conversationalMode(input) {
  console.log(chalk.blue(`\n💭 Modo conversacional: "${input}"`));
  console.log(chalk.gray('(Implementação real processaria linguagem natural aqui)\n'));
  main();
}

// Inicialização
function main() {
  mainMenu();
}

// Verificar dependências
const requiredPackages = ['inquirer', 'chalk', 'ora'];
const missingPackages = requiredPackages.filter(pkg => {
  try {
    require.resolve(pkg);
    return false;
  } catch {
    return true;
  }
});

if (missingPackages.length > 0) {
  console.error(chalk.red(`❌ Pacotes necessários não encontrados: ${missingPackages.join(', ')}`));
  console.error(chalk.yellow('Execute: npm install inquirer chalk ora'));
  process.exit(1);
}

// Iniciar CLI
if (require.main === module) {
  main();
}

module.exports = {
  main,
  listTasks,
  createTask,
  searchContent,
  validateStructure
};
