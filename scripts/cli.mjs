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
const AUTOMATION_MODE = process.env.AI_DOC_CLI_MODE || null;

function getAutomationPayload() {
  const raw = process.env.AI_DOC_CLI_INPUT;
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch (error) {
    console.warn('⚠️ Entrada automatizada inválida em AI_DOC_CLI_INPUT. Ignorando.');
    return null;
  }
}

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

async function createTask() {
  console.log(chalk.blue('\n🚀 Criar nova task\n'));

  const { personas, choices } = buildPersonaChoices();
  const automationPayload = getAutomationPayload();
  const usingAutomation = Boolean(automationPayload);

  if (usingAutomation) {
    console.log(chalk.gray('⚙️ CLI em modo automatizado (AI_DOC_CLI_INPUT detectado).'));
  }

  const answers = usingAutomation ? automationPayload : await inquirer.prompt([
    {
      type: 'input',
      name: 'title',
      message: 'Título da task:',
      validate: input => input.trim() !== '' || 'Título é obrigatório',
    },
    {
      type: 'input',
      name: 'summary',
      message: 'Resumo curto (linha do cabeçalho):',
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
        { name: 'Baixa', value: 'low' },
      ],
      default: 'medium',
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
      message: 'Contexto (pode usar markdown curto):',
    },
    {
      type: 'input',
      name: 'docs',
      message: 'Documentação relacionada (use "caminho::motivo", separando por ";" ou quebra de linha):',
    },
    {
      type: 'input',
      name: 'analyses',
      message: 'Análises relacionadas (formato "caminho::nota"):',
    },
    {
      type: 'input',
      name: 'related',
      message: 'Tasks relacionadas (formato "arquivo::motivo::status"):',
    },
    {
      type: 'input',
      name: 'files',
      message: 'Arquivos principais (use "`caminho`::responsabilidade"):',
    },
    {
      type: 'input',
      name: 'checklist',
      message: 'Checklist (itens separados por ";" ou quebra de linha):',
    },
    {
      type: 'input',
      name: 'dod',
      message: 'Definição de pronto (itens separados por ";" ou quebra de linha):',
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
  const filepath = path.join(TASKS_DIR, filename);

  if (fs.existsSync(filepath)) {
    console.log(chalk.red(`❌ Já existe uma task com o slug ${filename}. Escolha outro título ou ajuste manualmente.`));
    return main();
  }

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

  fs.writeFileSync(filepath, content);
  console.log(chalk.green(`✓ Task criada: ${filename}`));
  console.log(chalk.gray(`   Caminho: ${filepath}`));

  if (AUTOMATION_MODE === 'create-task') {
    console.log(chalk.gray('🧪 Execução automatizada concluída.'));
    return;
  }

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

  const spinner = ora('Buscando conteúdo...').start();

  // Simulação de busca (implementação real usaria fuse.js)
  setTimeout(() => {
    spinner.succeed();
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
  const spinner = ora('Validando estrutura...').start();

  const checks = [
    { name: 'Diretório .ai-doc', check: fs.existsSync('.ai-doc') },
    { name: 'Diretório data/tasks', check: fs.existsSync(TASKS_DIR) },
    { name: 'Diretório data/identity', check: fs.existsSync('.ai-doc/data/identity') },
    { name: 'Package.json', check: fs.existsSync('package.json') },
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
  }, 800);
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
  if (AUTOMATION_MODE === 'create-task') {
    await createTask();
    return;
  }

  await mainMenu();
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
main();
