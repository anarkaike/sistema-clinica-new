#!/usr/bin/env node

/**
 * AI-Doc CLI Simplificado
 *
 * Uso: node scripts/cli-simple.mjs
 */

import inquirer from 'inquirer';
import chalk from 'chalk';
import fs from 'fs';
import path from 'path';
import {
  ensureTasksDir,
  listActivePersonas,
  sanitizeSlug,
  parseReferenceList,
  parseChecklist,
  buildTaskContent,
  formatDate,
  getDefaultEpicId,
  normalizePersona,
} from './lib/taskUtils.mjs';

const TASKS_DIR = ensureTasksDir();

function readTaskMetadata(filePath) {
  const content = fs.readFileSync(filePath, 'utf8');
  const title = content.match(/^#\s+(.+)$/m)?.[1]?.trim();
  const status = content.match(/status:\s*(.+)/)?.[1]?.trim();
  return {
    title: title || path.basename(filePath),
    status: status || 'unknown',
  };
}

function listTasks() {
  return fs.readdirSync(TASKS_DIR)
    .filter(file => file.endsWith('.md') && file.toLowerCase() !== 'readme.md')
    .map(file => {
      const metadata = readTaskMetadata(path.join(TASKS_DIR, file));
      return { file, ...metadata };
    });
}

function buildPersonaChoices() {
  const personas = listActivePersonas();
  const choices = personas.map(persona => ({
    name: `${persona.name} (${persona.status}) — Dev: ${persona.dev}`,
    value: persona.name,
  }));

  choices.push(new inquirer.Separator(), { name: 'Outro (digitar manualmente)', value: '__custom__' });

  return { personas, choices };
}

// Simple spinner replacement
class SimpleSpinner {
  constructor(text) {
    this.text = text;
    this.chars = ['⠋', '⠙', '⠹', '⠸', '⠼', '⠴', '⠦', '⠧', '⠇', '⠏'];
    this.index = 0;
    this.interval = null;
  }

  start() {
    process.stdout.write('\x1B[?25l'); // Hide cursor
    this.interval = setInterval(() => {
      process.stdout.write(`\r${this.chars[this.index]} ${this.text}`);
      this.index = (this.index + 1) % this.chars.length;
    }, 100);
  }

  succeed(text) {
    this.stop();
    process.stdout.write(`\r✓ ${text || this.text}\n`);
  }

  fail(text) {
    this.stop();
    process.stdout.write(`\r✗ ${text || this.text}\n`);
  }

  stop() {
    if (this.interval) {
      clearInterval(this.interval);
      this.interval = null;
    }
    process.stdout.write('\x1B[?25h'); // Show cursor
  }
}

async function createTask() {
  console.log(chalk.blue('\n🚀 Criar nova task\n'));

  const { personas, choices } = buildPersonaChoices();

  const answers = await inquirer.prompt([
    {
      type: 'input',
      name: 'title',
      message: 'Título da task:',
      validate: input => input.trim() !== '' || 'Título é obrigatório'
    },
    {
      type: 'input',
      name: 'summary',
      message: 'Resumo curto:',
    },
    {
      type: 'list',
      name: 'persona',
      message: 'Escolha a persona responsável:',
      choices,
    },
    {
      type: 'input',
      name: 'personaCustom',
      message: 'Informe o nome da persona (AI-XXXX):',
      when: answers => answers.persona === '__custom__',
      validate: input => input.trim() !== '' || 'Persona é obrigatória',
    },
    {
      type: 'input',
      name: 'devName',
      message: 'Nome do dev responsável (opcional):',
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
      name: 'requester',
      message: 'Solicitante:',
      default: 'Junio Vitorino',
    },
    {
      type: 'input',
      name: 'context',
      message: 'Contexto:',
    },
    {
      type: 'input',
      name: 'docs',
      message: 'Documentação relacionada (formato caminho::nota):',
    },
    {
      type: 'input',
      name: 'analyses',
      message: 'Análises relacionadas:',
    },
    {
      type: 'input',
      name: 'related',
      message: 'Tasks relacionadas:',
    },
    {
      type: 'input',
      name: 'files',
      message: 'Arquivos principais:',
    },
    {
      type: 'input',
      name: 'checklist',
      message: 'Checklist (separar por ";" ou quebra de linha):',
    },
    {
      type: 'input',
      name: 'dod',
      message: 'Definição de pronto:',
    },
    {
      type: 'input',
      name: 'epic',
      message: 'Epic ID (Enter para usar o ativo atual):',
    },
  ]);

  const personaName = answers.persona === '__custom__'
    ? normalizePersona(answers.personaCustom)
    : normalizePersona(answers.persona);

  const personaMeta = personas.find(p => p.name === answers.persona);
  const devName = personaMeta?.dev && !answers.devName ? personaMeta.dev : answers.devName;

  const startDate = formatDate();
  const slug = sanitizeSlug(answers.title);
  const filename = `AI-${personaName}--TASK-${startDate.replace(/-/g, '')}--${slug}.md`;
  const filepath = `${TASKS_DIR}/${filename}`;

  const content = buildTaskContent({
    title: answers.title,
    summary: answers.summary,
    requester: answers.requester,
    context: answers.context,
    docs: parseReferenceList(answers.docs),
    analyses: parseReferenceList(answers.analyses),
    relatedTasks: parseReferenceList(answers.related),
    codeFiles: parseReferenceList(answers.files),
    checklist: parseChecklist(answers.checklist),
    dod: parseChecklist(answers.dod),
    persona: personaName,
    devName,
    priority: answers.priority,
    epicId: answers.epic || getDefaultEpicId(),
    startDate,
  });

  await fs.promises.writeFile(filepath, content);
  console.log(chalk.green(`✓ Task criada: ${filename}`));
  console.log(chalk.gray(`   Caminho: ${filepath}`));
  main();
}

async function searchContent() {
  const { query } = await inquirer.prompt([
    {
      type: 'input',
      name: 'query',
      message: 'Buscar por:',
      validate: input => input.trim() !== '' || 'Termo de busca é obrigatório'
    }
  ]);

  const spinner = new SimpleSpinner('Buscando conteúdo...');
  spinner.start();

  // Simulação de busca (implementação real usaria fuse.js)
  setTimeout(() => {
    spinner.succeed('Busca concluída');
    console.log(chalk.blue(`\n🔍 Resultados para "${query}":\n`));
    console.log(chalk.gray('(Implementação de busca real viria aqui)\n'));
    main();
  }, 1000);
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
`));
  main();
}

function validateStructure() {
  const spinner = new SimpleSpinner('Validando estrutura...');
  spinner.start();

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

async function mainMenu() {
  console.log(chalk.cyan('\n🤖 AI-Doc CLI v2.0\n'));

  const { action } = await inquirer.prompt([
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
  ]);

  switch (action) {
    case 'create-task':
      await createTask();
      break;
    case 'list-tasks':
      listTasksMenu();
      break;
    case 'search':
      await searchContent();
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

// Inicialização
async function main() {
  await mainMenu();
}

// Verificar dependências
const requiredPackages = ['inquirer', 'chalk'];
requiredPackages.forEach(pkg => {
  try {
    require.resolve(pkg);
  } catch {
    console.error(chalk.red(`❌ Pacote necessário não encontrado: ${pkg}`));
    console.error(chalk.yellow('Execute: npm install inquirer chalk'));
    process.exit(1);
  }
});

// Iniciar CLI
main();
