import fs from 'fs';
import path from 'path';

const IDS_ROOT = path.join(process.cwd(), '.ai-doc/ids');
const IDS_AGENTS_DIR = path.join(IDS_ROOT, 'agents');
const IDS_DEVS_DIR = path.join(IDS_ROOT, 'players');
const TASKS_DIR = path.join(process.cwd(), '.ai-doc/tasks/33--in-dev');

const HEADING_IA = '1️⃣ Qual identidade a IA deve assumir?';
const HEADING_DEV = '2️⃣ Qual nome e último nome do DEV?';
const INACTIVITY_THRESHOLD_HOURS = 24;

function hoursToMs(hours) {
  return hours * 60 * 60 * 1000;
}

function truncateWords(text = '', maxWords = 5) {
  if (!text) return '';
  const words = text.split(/\s+/).filter(Boolean);
  if (words.length <= maxWords) {
    return text.trim();
  }
  return `${words.slice(0, maxWords).join(' ')}…`;
}

function readFileIfExists(filePath) {
  if (!fs.existsSync(filePath)) {
    return null;
  }
  return fs.readFileSync(filePath, 'utf-8');
}

function formatDate(date) {
  const d = new Date(date);
  const year = d.getFullYear();
  const month = `${d.getMonth() + 1}`.padStart(2, '0');
  const day = `${d.getDate()}`.padStart(2, '0');
  const time = d.toTimeString().split(' ')[0];
  return `${year}-${month}-${day} ${time}`;
}

function formatRelativeTime(date) {
  const diffMs = Date.now() - date.getTime();
  const diffMinutes = Math.floor(diffMs / (1000 * 60));
  if (diffMinutes < 1) return 'agora';
  if (diffMinutes < 60) return `há ${diffMinutes} min`;
  const diffHours = Math.floor(diffMinutes / 60);
  if (diffHours < 24) return `há ${diffHours} h`;
  const diffDays = Math.floor(diffHours / 24);
  return `há ${diffDays} d`;
}

function collectIdentityFiles(prefix, dirs) {
  const entries = [];
  dirs.forEach(dir => {
    if (!fs.existsSync(dir)) return;
    fs.readdirSync(dir)
      .filter(file => file.endsWith('.md') && file.startsWith(prefix))
      .forEach(file => {
        const filePath = path.join(dir, file);
        const stats = fs.statSync(filePath);
        entries.push({
          name: file.replace('.md', ''),
          filePath,
          mtime: stats.mtime
        });
      });
  });
  return entries.sort((a, b) => b.mtime - a.mtime);
}

function parseFrontmatter(content) {
  if (!content.startsWith('---')) return {};
  const endIdx = content.indexOf('---', 3);
  if (endIdx === -1) return {};
  const frontmatter = content.substring(3, endIdx).trim();
  return frontmatter.split('\n').reduce((acc, line) => {
    const [key, ...valueParts] = line.split(':');
    if (!key || valueParts.length === 0) return acc;
    acc[key.trim()] = valueParts.join(':').trim();
    return acc;
  }, {});
}

function extractSectionLines(content, headingLabel) {
  const lines = content.split('\n');
  let capture = false;
  const collected = [];

  for (const rawLine of lines) {
    const line = rawLine.trimEnd();
    if (!capture && line.startsWith(headingLabel)) {
      capture = true;
      continue;
    }

    if (capture) {
      if (/^##\s/.test(line.trim()) || /^###\s/.test(line.trim())) {
        break;
      }
      collected.push(line.trim());
    }
  }

  return collected.filter(Boolean);
}

function cleanBullet(line) {
  return line
    .replace(/^[-*+]\s*/, '')
    .replace(/\*\*/g, '')
    .replace(/`/g, '')
    .trim();
}

function extractBullets(content, headingLabel) {
  return extractSectionLines(content, headingLabel).map(cleanBullet).filter(Boolean);
}

function getRecentTasks(identityName, limit = 2) {
  if (!fs.existsSync(TASKS_DIR)) return [];
  const files = fs.readdirSync(TASKS_DIR).filter(file => file.startsWith(`${identityName}--TASK`));
  const withMeta = files.map(file => {
    const filePath = path.join(TASKS_DIR, file);
    const stats = fs.statSync(filePath);
    return { file, mtime: stats.mtime };
  });
  withMeta.sort((a, b) => b.mtime - a.mtime);
  return withMeta.slice(0, limit).map(task =>
    task.file
      .replace(`${identityName}--TASK-`, '')
      .replace(/\.md$/, '')
      .replace(/-/g, ' ')
      .trim()
  );
}

function buildIaSummary(agent) {
  const content = readFileIfExists(agent.filePath);
  if (!content) {
    return [
      'Foco: documento não encontrado.',
      'Status: contexto indisponível.'
    ];
  }

  const frontmatter = parseFrontmatter(content);
  const goals = extractBullets(content, '### 🔜 Para onde vou');
  const tasks = getRecentTasks(agent.name);
  const focus = (frontmatter.description || '').split(/[.!]/)[0]?.trim();
  const compactFocus = focus ? truncateWords(focus, 5) : 'Contexto em construção';
  const next = goals.length ? truncateWords(goals[0], 8) : 'Definiremos juntos';
  const summary = [`Foco: ${compactFocus}`, `Próximo: ${next}`];

  if (tasks.length) {
    summary.push(`Última task: ${truncateWords(tasks[0], 8)}`);
  }

  return summary;
}

function printIaSection(agents) {
  console.log(`${HEADING_IA}\n`);

  if (!agents.length) {
    console.log('   Nenhuma identidade de IA encontrada. Crie uma nova ficha em `.ai-doc/ids/`.\n');
    return;
  }

  agents.forEach((agent, index) => {
    const status = agent.isActive ? 'Ativa' : 'Inativa';
    console.log(`${index + 1} - [IA] ${agent.name} • ${formatRelativeTime(agent.mtime)} • ${status}`);
    buildIaSummary(agent).forEach(line => console.log(`      ${line}`));
    console.log('');
  });
}

function buildDevLine(dev, index) {
  const content = readFileIfExists(dev.filePath) || '';
  const frontmatter = parseFrontmatter(content);
  const description = frontmatter.description;
  console.log(`${index + 1} - [DEV] ${dev.name} (Última mod: ${formatDate(dev.mtime)})`);
  if (description) {
    console.log(`      Contexto: ${description}`);
  }
  console.log('');
}

function printDevSection(devs) {
  console.log(`${HEADING_DEV}\n`);

  if (!devs.length) {
    console.log('   Nenhum DEV registrado. Vamos criar uma nova ficha juntos?\n');
  } else {
    devs.forEach((dev, index) => buildDevLine(dev, index));
  }

  console.log(`${devs.length + 1} - Ou me diga seu nome e último nome\n`);
}

function getTaskCount() {
  if (!fs.existsSync(TASKS_DIR)) return 0;
  return fs
    .readdirSync(TASKS_DIR)
    .filter(file => file.endsWith('.md'))
    .length;
}

function printMetrics(agents, devs) {
  const totalIas = agents.length;
  const activeIas = agents.filter(agent => agent.isActive).length;
  const totalDevs = devs.length;
  const activeDevs = devs.filter(dev => dev.isActive).length;
  const tasksInDev = getTaskCount();

  console.log(
    `📊 Métricas: IAs ativas ${activeIas}/${totalIas} • Devs ativos ${activeDevs}/${totalDevs} • Tasks em 33--in-dev: ${tasksInDev}\n`
  );
}

function printInactiveSuggestions(inactiveAgents) {
  console.log('📁 Inativas (>24h)\n');
  if (!inactiveAgents.length) {
    console.log('   Nenhuma IA parada. Tudo sincronizado!\n');
    return;
  }

  inactiveAgents.forEach(agent => {
    const inactivePath = `.ai-doc/ids/${agent.name}.inactive.md`;
    console.log(
      `   - ${agent.name}: último toque ${formatRelativeTime(agent.mtime)} • considere atualizar ou arquivar em ${inactivePath}`
    );
  });
  console.log('');
}

function main() {
  const now = Date.now();
  const agents = collectIdentityFiles('AI-', [IDS_ROOT, IDS_AGENTS_DIR]).map(entry => ({
    ...entry,
    isActive: now - entry.mtime.getTime() <= hoursToMs(INACTIVITY_THRESHOLD_HOURS)
  }));
  const devs = collectIdentityFiles('DEV-', [IDS_ROOT, IDS_DEVS_DIR]).map(entry => ({
    ...entry,
    isActive: now - entry.mtime.getTime() <= hoursToMs(INACTIVITY_THRESHOLD_HOURS)
  }));
  const inactiveAgents = agents.filter(agent => !agent.isActive);

  console.log('\n🧭  DEVO ASSUMIR QUEM? (Selecione pelo número ou nome)\n');
  printMetrics(agents, devs);
  printIaSection(agents);
  printDevSection(devs);
  printInactiveSuggestions(inactiveAgents);
  console.log('💡 Responda com o número, nome ou codinome desejado.\n');
}

main();
