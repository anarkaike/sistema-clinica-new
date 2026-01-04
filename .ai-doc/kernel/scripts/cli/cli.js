#!/usr/bin/env node

/**
 * AI-Doc CLI - Interface interativa com modo conversacional
 *
 * Uso: npm run ai:cli
 */

import inquirer from 'inquirer';
import chalk from 'chalk';
import ora from 'ora';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import Fuse from 'fuse.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Configuração
const projectRoot = path.resolve(__dirname, '../../../../');
const CONFIG = {
  tasksDir: path.join(projectRoot, '.ai-doc/data/tasks'),
  sprintActive: null,
};

// Helper functions
function listTasks(dir = path.join(projectRoot, '.ai-doc/data/tasks/33--in-dev')) {
  if (!fs.existsSync(dir)) {
    return [];
  }

  return fs.readdirSync(dir)
    .filter(file => file.endsWith('.md'))
    .map(file => {
      const content = fs.readFileSync(path.join(dir, file), 'utf8');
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
  ]).then(async ({ query }) => {
    const spinner = ora('Buscando conteúdo...').start();
    try {
      const { documents, index } = loadSearchIndex();
      const fuse = new Fuse(documents, {
        keys: ['content', 'title', 'filepath'],
        includeMatches: true,
        ignoreLocation: true,
        threshold: 0.3,
      }, index);

      const results = fuse.search(query);
      spinner.succeed(`Encontrados ${results.length} resultados para "${query}"`);

      if (results.length > 0) {
        console.log(chalk.blue(`\n🔍 Resultados para "${query}":\n`));
        results.slice(0, 5).forEach(result => { // Limita a 5 resultados para conciseness
          console.log(chalk.green(`📄 ${result.item.title} (${result.item.filepath})`));
          result.matches.forEach(match => {
            if (match.key === 'content') {
              const content = result.item.content;
              const indices = match.indices;
              let highlightedContent = '';
              let lastIndex = 0;
              indices.forEach(([start, end]) => {
                highlightedContent += content.substring(lastIndex, start) + chalk.yellow(content.substring(start, end + 1));
                lastIndex = end + 1;
              });
              highlightedContent += content.substring(lastIndex);
              console.log(chalk.gray(`  ...${highlightedContent.substring(0, 200)}...\n`)); // Limita o preview
            }
          });
        });
      } else {
        console.log(chalk.yellow('Nenhum resultado encontrado.'));
      }
    } catch (error) {
      spinner.fail('Erro ao realizar busca.');
      console.error(chalk.red(error.message));
    }
    main();
  });
}

function loadSearchIndex() {
  const indexPath = path.join(projectRoot, '.ai-doc', 'data', 'memory', 'search-index.json');
  if (!fs.existsSync(indexPath)) {
    throw new Error('Índice de busca não encontrado. Execute primeiro: npm run ai:build-search-index');
  }
  const data = JSON.parse(fs.readFileSync(indexPath, 'utf8'));
  const index = Fuse.parseIndex(data.index);
  return { documents: data.documents, index };
}

function showHelp() {
  console.log(chalk.blue(`
🤖 AI-Doc CLI v2.0 - Ajuda

Comandos disponíveis:
• create-task    - Criar nova task
• list-tasks     - Listar tasks em progresso
• search         - Buscar conteúdo
• validate       - Validar estrutura
• conversational - Entrar no modo conversacional
• help           - Mostrar esta ajuda

Modo conversacional:
Digite comandos em linguagem natural como:
"criar uma task para novo recurso"
"listar tasks em progresso"
"buscar sobre docker"
"validar estrutura"
"ajuda"
"sair"
`));
  main();
}

function validateStructure() {
  const spinner = ora('Validando estrutura...').start();

  // Validações básicas
  const checks = [
    { name: 'Diretório .ai-doc', check: fs.existsSync('.ai-doc') },
    { name: 'Diretório data/tasks', check: fs.existsSync('.ai-doc/data/tasks') },
    { name: 'Diretório data/identity', check: fs.existsSync('.ai-doc/data/identity') },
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
        { name: '💬 Modo conversacional', value: 'conversational' },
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
      case 'conversational':
        conversationalMode();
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

// Conversational mode
function conversationalMode() {
  console.log(chalk.cyan('\n🤖 Modo Conversacional - Digite um comando natural ou "menu" para voltar:\n'));

  const history = [];
  let historyIndex = -1;

  function ask() {
    inquirer.prompt([
      {
        type: 'input',
        name: 'input',
        message: '>',
        validate: input => input.trim() !== '' || 'Digite um comando'
      }
    ]).then(({ input }) => {
      const command = input.toLowerCase().trim();

      if (command === 'menu') {
        main();
        return;
      }

      // Add to history
      if (command !== 'sair' && command !== 'menu') {
        history.push(input);
        historyIndex = history.length;
      }

      // Simple parser
      if (command.includes('criar') && command.includes('task')) {
        console.log(chalk.blue('✓ Entendi: criar nova task'));
        createTask().then(() => ask());
      } else if (command.includes('listar') && command.includes('task')) {
        console.log(chalk.blue('✓ Entendi: listar tasks'));
        listTasksMenu();
        setTimeout(ask, 1000);
      } else if (command.includes('buscar')) {
        const query = input.match(/buscar (sobre )?(.*)/)?.[2] || '';
        console.log(chalk.blue(`✓ Entendi: buscar sobre "${query}"`));
        if (query) {
          inquirer.prompt([{ type: 'input', name: 'query', message: 'Buscar por:', default: query }])
            .then(({ query }) => {
              const spinner = ora('Buscando conteúdo...').start();
              setTimeout(() => {
                spinner.succeed();
                console.log(chalk.blue(`\n🔍 Resultados para "${query}":\n`));
                console.log(chalk.gray('(Implementação de busca real viria aqui)\n'));
                ask();
              }, 1000);
            });
        } else {
          searchContent().then(() => ask());
        }
      } else if (command.includes('validar')) {
        console.log(chalk.blue('✓ Entendi: validar estrutura'));
        validateStructure();
        setTimeout(ask, 1000);
      } else if (command.includes('ajuda')) {
        showHelp();
        setTimeout(ask, 1000);
      } else if (command === 'sair') {
        console.log(chalk.green('\n👋 Até logo!\n'));
        process.exit(0);
      } else {
        console.log(chalk.red('Não entendi o comando. Tente: "criar task", "listar tasks", "buscar sobre algo", "validar", "ajuda" ou "menu"'));
        console.log(chalk.gray('Dica: Use "ajuda" para ver todos os comandos disponíveis.'));
        ask();
      }
    }).catch(() => {
      console.log(chalk.red('\nErro no modo conversacional.\n'));
      main();
    });
  }

  ask();
}

// Verificar dependências
const requiredPackages = ['inquirer', 'chalk', 'ora'];
const missingPackages = requiredPackages.filter(pkg => {
  try {
    import.meta.resolve(pkg);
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
if (import.meta.url === new URL(import.meta.url).href) {
  // Check if conversational mode
  const args = process.argv.slice(2);
  if (args.includes('--conversational')) {
    conversationalMode();
  } else {
    main();
  }
}

export {
  main,
  listTasks,
  createTask,
  searchContent,
  validateStructure
};
