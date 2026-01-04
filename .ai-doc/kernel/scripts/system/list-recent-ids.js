import fs from 'fs';
import path from 'path';

const IDS_ROOT = path.join(process.cwd(), '.ai-doc/ids');
const IDS_AGENTS_DIR = path.join(IDS_ROOT, 'IAs');
const IDS_DEVS_DIR = path.join(IDS_ROOT, 'DEVs');
const TASKS_IN_DEV_DIR = path.join(process.cwd(), '.ai-doc/tasks/33--in-dev');
const TASKS_NEW_DIR = path.join(process.cwd(), '.ai-doc/tasks/55--new');
const TASKS_DONE_DIR = path.join(process.cwd(), '.ai-doc/tasks/77--done');
const PRESENCE_DIR = path.join(process.cwd(), '.ai-doc/contexts/presence');
const PRESENCE_DISCONNECTED_DIR = path.join(PRESENCE_DIR, 'disconnected');
const PRESENCE_EXPIRATION_MS = 2 * 60 * 60 * 1000; // 2 horas

const HEADING_IA = '1️⃣ Identidades de IA disponíveis';
const HEADING_DEV = '2️⃣ Perfis de DEV registrados';
const INACTIVITY_THRESHOLD_HOURS = 24;
const MAX_AVAILABLE_IAS = 10;
const ICONS = {
  'AI-ÍcaroNebuloso': '🟡🦅',
  'AI-TRON': '🟡⚡',
  'AI-JIRAYA': '🟡🐾',
  'AI-SAKURA': '🟡🌸',
  'AI-DOC-ARQUITETO': '🟡🏛️',
  'AI-HOKAGE': '🟡🔥',
  'AI-NARUTO': '🟡🌀',
  'AI-SASUKE': '🟡🌑',
  'AI-HINATA': '🟡🫧',
  'AI-GAARA': '🟡🌪️',
  'AI-OrionZen': '🟡🧘',
  'AI-INUYASHA': '🟡🐺',
  'AI-AURORA': '🟡🌅',
  'AI-LUMINA': '🟡💡',
  'AI-LinceGalactico': '🟡🐆',
  'AI-COMETA': '🟡☄️',
  'AI-SERAPH': '🟡🪽'
};

function ensureDir(dirPath) {
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
  }
}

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

function parseArgs(argv) {
  const options = {};
  let currentKey = null;

  argv.forEach(arg => {
    if (arg.startsWith('--')) {
      const [key, rawValue] = arg.replace(/^--/, '').split('=');
      if (rawValue !== undefined) {
        options[key] = rawValue;
        currentKey = null;
      } else {
        currentKey = key;
        options[key] = true;
      }
    } else if (currentKey) {
      options[currentKey] = arg;
      currentKey = null;
    }
  });

  return options;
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
  if (!fs.existsSync(TASKS_IN_DEV_DIR)) return [];
  const files = fs.readdirSync(TASKS_IN_DEV_DIR).filter(file => file.startsWith(`${identityName}--TASK`));
  const withMeta = files.map(file => {
    const filePath = path.join(TASKS_IN_DEV_DIR, file);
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

function getIcon(identity) {
  return ICONS[identity] || '💛';
}

function loadPresence() {
  const presence = {
    ia: {},
    dev: {}
  };

  if (!fs.existsSync(PRESENCE_DIR)) {
    return presence;
  }

  ensureDir(PRESENCE_DISCONNECTED_DIR);
  const now = Date.now();

  fs.readdirSync(PRESENCE_DIR)
    .filter(file => file.endsWith('.json'))
    .forEach(file => {
      const filePath = path.join(PRESENCE_DIR, file);
      let data;
      try {
        data = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
      } catch (error) {
        console.warn(`⚠️  Não foi possível ler arquivo de presença ${file}: ${error.message}`);
        return;
      }

      const baseName = file.replace('.json', '');
      const [prefix, ...rest] = baseName.split('-');
      const slug = rest.join('-');

      if (!slug) return;

      const updatedAt = data.updated_at ? new Date(data.updated_at) : null;
      const ageMs = updatedAt ? now - updatedAt.getTime() : Infinity;
      if (ageMs > PRESENCE_EXPIRATION_MS) {
        const target = path.join(PRESENCE_DISCONNECTED_DIR, file);
        fs.renameSync(filePath, target);
        console.log(`🔕 Presença expirada movida para ${path.relative(process.cwd(), target)}`);
        return;
      }

      if (prefix === 'IA') {
        presence.ia[slug] = { ...data, slug };
      } else if (prefix === 'DEV') {
        presence.dev[slug] = { ...data, slug };
      }
    });

  return presence;
}

function buildIaSummary(agent) {
  const content = readFileIfExists(agent.filePath);
  if (!content) {
    return [];
  }

  const frontmatter = parseFrontmatter(content);
  const goals = extractBullets(content, '### 🔜 Para onde vou');
  const tasks = getRecentTasks(agent.name);
  const focus = (frontmatter.description || '').split(/[.!]/)[0]?.trim();
  const compactFocus = focus ? truncateWords(focus, 5) : 'Contexto em construção';
  const next = goals.length ? truncateWords(goals[0], 8) : 'Definiremos juntos';
  const summary = [];
  if (compactFocus) {
    summary.push(`- Foco: ${compactFocus}`);
  }
  if (next) {
    summary.push(`- Próximo: ${next}`);
  }

  if (tasks.length) {
    summary.push(`- Última task: ${truncateWords(tasks[0], 8)}`);
  }

  return summary;
}

function printSectionDivider() {
  console.log('---\n');
}

function formatPresenceInfo(record) {
  if (!record) return null;
  const updatedAt = record.updated_at ? new Date(record.updated_at) : null;
  const relative = updatedAt ? formatRelativeTime(updatedAt) : 'tempo indeterminado';
  const ide = record.ide || 'IDE não informada';
  const status = record.status || 'ativo';
  const dev = record.dev ? `• DEV ${record.dev}` : '';
  return `${status} • ${ide} • ${relative} ${dev}`.trim();
}

function printIaGroup(title, list, emptyMessage) {
  console.log(`${title}\n`);

  if (!list.length) {
    console.log(`   ${emptyMessage}\n`);
    return;
  }

  list.forEach((agent, index) => {
    const status = agent.isActive ? 'Ativa' : 'Offline';
    const presenceInfo = formatPresenceInfo(agent.presence);
    const icon = getIcon(agent.name);
    console.log(
      `${icon}  ${index + 1} - [IA] ${agent.name} • ${formatRelativeTime(agent.mtime)} • ${status}`
    );
    if (presenceInfo) {
      console.log(`      - Presença: ${presenceInfo}`);
    }
    buildIaSummary(agent).forEach(line => console.log(`      ${line}`));
    console.log('');
  });
}

function buildDevLine(dev, index) {
  const content = readFileIfExists(dev.filePath) || '';
  const frontmatter = parseFrontmatter(content);
  const description = frontmatter.description;
  const presenceInfo = formatPresenceInfo(dev.presence);
  const status = dev.isActive ? 'Ativo' : 'Offline';
  console.log(`💛👤  ${index + 1} - [DEV] ${dev.name} • ${status} • Última mod: ${formatDate(dev.mtime)}`);
  if (presenceInfo) {
    console.log(`      - Presença: ${presenceInfo}`);
  }
  if (description) {
    console.log(`      - Contexto: ${description}`);
  }
  console.log('\n');
}

function printDevSection(devs, mode) {
  console.log(`${HEADING_DEV}\n`);

  if (!devs.length) {
    console.log('   Nenhum DEV registrado.\n');
  } else {
    devs.forEach((dev, index) => buildDevLine(dev, index));
  }

  if (mode === 'dev') {
    console.log(`${devs.length + 1} - Informe manualmente seu nome completo para registrar presença\n`);
  }
}

function countTasksIn(dir) {
  if (!fs.existsSync(dir)) return 0;
  return fs.readdirSync(dir).filter(file => file.endsWith('.md')).length;
}

function printMetrics(agents, devs, tasksMetrics) {
  const totalIas = agents.length;
  const activeIas = agents.filter(agent => agent.isActive).length;
  const availableIas = totalIas - activeIas;
  const totalDevs = devs.length;
  const activeDevs = devs.filter(dev => dev.isActive).length;
  console.log('📊 Métricas Gerais:');
  console.log(
    `         - IAs • Ativas ${activeIas}/${totalIas} • Disponíveis ${availableIas}/${totalIas}`
  );
  console.log(
    `         - Tasks • in-dev: ${tasksMetrics.inDev} • in-new: ${tasksMetrics.inNew} • done: ${tasksMetrics.done}\n`
  );
}

function buildInactiveEntries(staleAgents, overflowAgents) {
  const map = new Map();

  staleAgents.forEach(agent => {
    map.set(agent.name, {
      agent,
      reason: 'Sem toque recente (>24h)'
    });
  });

  overflowAgents.forEach(agent => {
    if (!map.has(agent.name)) {
      map.set(agent.name, {
        agent,
        reason: 'Fora do top 10 de disponibilidade'
      });
    }
  });

  return Array.from(map.values());
}

function printInactiveSuggestions(entries) {
  console.log('📁 Inativas (paradas ou fora do top 10)\n');
  if (!entries.length) {
    console.log('   Nenhuma IA parada. Tudo sincronizado!\n');
    return;
  }

  entries.forEach(({ agent, reason }) => {
    const inactivePath = `.ai-doc/ids/${agent.name}.inactive.md`;
    console.log(`🔸 ${agent.name}:`);
    console.log(`     Último toque ${formatRelativeTime(agent.mtime)} • ${reason}`);
    console.log(`     Sugestão: atualizar ficha ou arquivar em ${inactivePath}\n`);
  });
}

function main() {
  const options = parseArgs(process.argv.slice(2));
  const mode = (options.mode || 'ia').toLowerCase();
  const now = Date.now();
  const presence = loadPresence();
  const agents = collectIdentityFiles('AI-', [IDS_ROOT, IDS_AGENTS_DIR]).map(entry => {
    const presenceRecord = presence.ia[entry.name] || null;
    return {
      ...entry,
      presence: presenceRecord,
      isActive: Boolean(presenceRecord)
    };
  });
  const devs = collectIdentityFiles('DEV-', [IDS_ROOT, IDS_DEVS_DIR]).map(entry => {
    const presenceRecord = presence.dev[entry.name] || null;
    return {
      ...entry,
      presence: presenceRecord,
      isActive: Boolean(presenceRecord)
    };
  });
  const agentsWorking = agents.filter(agent => agent.isActive);
  const agentsAvailable = agents.filter(agent => !agent.isActive);
  const availableDisplayed = agentsAvailable.slice(0, MAX_AVAILABLE_IAS);
  const overflowAgents = agentsAvailable.slice(MAX_AVAILABLE_IAS);
  const staleAgents = agents
    .filter(agent => !agent.isActive)
    .filter(agent => now - agent.mtime.getTime() > hoursToMs(INACTIVITY_THRESHOLD_HOURS));
  const tasksMetrics = {
    inDev: countTasksIn(TASKS_IN_DEV_DIR),
    inNew: countTasksIn(TASKS_NEW_DIR),
    done: countTasksIn(TASKS_DONE_DIR)
  };
  const inactiveEntries = buildInactiveEntries(staleAgents, overflowAgents);

  console.log('\n🧭  Painel de Identidades — Referência rápida\n');
  printSectionDivider();
  printMetrics(agents, devs, tasksMetrics);
  printSectionDivider();
  printIaGroup('1️⃣ IAs para Escolher:', availableDisplayed, 'Nenhuma IA disponível no momento.');
  printSectionDivider();
  printIaGroup('2️⃣ IAs Trabalhando:', agentsWorking, 'Nenhuma IA registrada em presença.');
  printSectionDivider();
  printDevSection(devs, mode);
  printSectionDivider();
  printInactiveSuggestions(inactiveEntries);
}

main();
