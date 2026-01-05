#!/usr/bin/env node

import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';

const PROJECT_ROOT = process.cwd();
const TEMPLATE_PATH = path.join(PROJECT_ROOT, '.ai-doc/ai-modules/___templates/assets/tmp--scrum-daily.md');
const SCRUM_ROOT = path.join(PROJECT_ROOT, '.ai-doc/data/scrum');
const DAILY_ROOT = path.join(SCRUM_ROOT, 'daily');
const TASKS_DIR = path.join(PROJECT_ROOT, '.ai-doc/data/tasks');
const PROJECT_STATE_FILE = path.join(PROJECT_ROOT, '.ai-doc/data/memory/project-state.json');
const PRESENCE_FILE = path.join(PROJECT_ROOT, '.ai-doc/data/live-state/presence.json');
const IDENTITIES_FILE = path.join(PROJECT_ROOT, '.ai-doc/data/identity/identities.json');

function parseArgs(argv) {
    const parsed = { force: false };
    for (let i = 0; i < argv.length; i += 1) {
        const arg = argv[i];
        if (!arg.startsWith('--')) continue;
        const [rawKey, rawValue] = arg.slice(2).split('=');
        const key = rawKey.trim();

        if (rawValue !== undefined) {
            parsed[key] = rawValue;
            continue;
        }

        const next = argv[i + 1];
        if (next && !next.startsWith('--')) {
            parsed[key] = next;
            i += 1;
        } else {
            parsed[key] = true;
        }
    }
    if (parsed.force === 'true') parsed.force = true;
    if (parsed.force === 'false') parsed.force = false;
    return parsed;
}

function safeJson(filePath, fallback = {}) {
    try {
        if (!fs.existsSync(filePath)) return fallback;
        return JSON.parse(fs.readFileSync(filePath, 'utf8'));
    } catch (error) {
        console.warn(`⚠️  Não foi possível ler ${filePath}: ${error.message}`);
        return fallback;
    }
}

function ensureDir(filePath) {
    const dir = path.dirname(filePath);
    if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
    }
}

function readTasks(limit = 10) {
    if (!fs.existsSync(TASKS_DIR)) return [];
    return fs.readdirSync(TASKS_DIR)
        .filter((name) => name.endsWith('.md') && name.toLowerCase() !== 'readme.md')
        .map((name) => {
            const fullPath = path.join(TASKS_DIR, name);
            const content = fs.readFileSync(fullPath, 'utf8');
            const { data } = matter(content);
            return {
                file: name,
                slug: name.replace('.md', ''),
                frontmatter: data || {},
                mtime: fs.statSync(fullPath).mtimeMs,
            };
        })
        .sort((a, b) => b.mtime - a.mtime)
        .slice(0, limit);
}

function countStatuses(tasks) {
    const counters = { completed: 0, in_progress: 0, blocked: 0 };
    tasks.forEach((task) => {
        const status = (task.frontmatter.status || '').toLowerCase();
        if (status === 'done' || status === 'completed') {
            counters.completed += 1;
        } else if (status === 'blocked') {
            counters.blocked += 1;
        } else {
            counters.in_progress += 1;
        }
    });
    return counters;
}

function detectParticipants(tasks, presence, identities) {
    const owners = new Set(
        tasks
            .map((task) => task.frontmatter.owner)
            .filter((owner) => typeof owner === 'string' && owner.trim().length > 0),
    );

    if (presence?.current_identity && presence?.current_dev) {
        owners.add(`${presence.current_identity} — ${presence.current_dev}`);
    }

    const activeIds = identities?.active || [];
    activeIds.forEach((entry) => {
        if (entry?.state?.status === 'locked') {
            owners.add(`${entry.persona} — ${entry.dev}`);
        }
    });

    if (owners.size === 0) {
        owners.add('AI-OrionZen — Junio Vitorino');
    }

    return Array.from(owners);
}

function buildParticipantsFrontmatter(participants) {
    return participants.map((p) => `  - "${p.replace(/"/g, "'")}"`).join('\n');
}

function buildParticipantsSection(participants) {
    return participants.map((p) => `- ${p}`).join('\n');
}

function buildEntriesSection(participants) {
    return participants
        .map(
            (p) => {
                const [persona, dev] = p.split('—').map((part) => part.trim());
                return `### ${persona || p} — ${dev || 'N/D'}\n- **O que fiz:** _(preencher)_\n- **Próximos passos:** _(preencher)_\n- **Bloqueios:** _(preencher)_\n- **Notas rápidas:** _(opcional)_\n`;
            },
        )
        .join('\n');
}

function buildTaskHighlights(tasks) {
    if (!tasks.length) {
        return '- Sem tarefas recentes no snapshot.';
    }
    return tasks
        .map((task) => {
            const status = task.frontmatter.status || 'unknown';
            const owner = task.frontmatter.owner || 'N/D';
            const priority = task.frontmatter.priority ? ` | Prioridade: ${task.frontmatter.priority}` : '';
            return `- **${task.slug}** (${status}) — Owner: ${owner}${priority}`;
        })
        .join('\n');
}

function renderTemplate(template, replacements) {
    return template.replace(/{{\s*([A-Z0-9_]+)\s*}}/g, (_, key) => {
        if (Object.prototype.hasOwnProperty.call(replacements, key)) {
            return replacements[key];
        }
        return `{{${key}}}`;
    });
}

function formatDateParts(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return { year, month, day, label: `${year}-${month}-${day}` };
}

function getSprintLabel(projectState) {
    if (!projectState?.sprint) return 'N/D';
    const number = projectState.sprint.number ?? 'N';
    const goal = projectState.sprint.goal || '';
    return `Sprint ${number}${goal ? ` - ${goal}` : ''}`;
}

function main() {
    const args = parseArgs(process.argv.slice(2));
    if (!fs.existsSync(TEMPLATE_PATH)) {
        throw new Error(`Template não encontrado em ${TEMPLATE_PATH}`);
    }

    const targetDate = args.date ? new Date(args.date) : new Date();
    if (Number.isNaN(targetDate.getTime())) {
        throw new Error(`Data inválida informada: ${args.date}`);
    }

    const { year, month, day, label } = formatDateParts(targetDate);
    const targetFile = path.join(DAILY_ROOT, String(year), month, `${day}.md`);

    if (fs.existsSync(targetFile) && !args.force) {
        console.log(`ℹ️  Daily já existe em ${path.relative(PROJECT_ROOT, targetFile)}. Use --force para sobrescrever.`);
        return;
    }

    const projectState = safeJson(PROJECT_STATE_FILE, {});
    const presence = safeJson(PRESENCE_FILE, {});
    const identities = safeJson(IDENTITIES_FILE, {});
    const tasks = readTasks();
    const stats = countStatuses(tasks);
    const participants = detectParticipants(tasks, presence, identities);

    const template = fs.readFileSync(TEMPLATE_PATH, 'utf8');
    const rendered = renderTemplate(template, {
        DATE: label,
        SPRINT: getSprintLabel(projectState),
        COMPLETED: String(stats.completed),
        IN_PROGRESS: String(stats.in_progress),
        BLOCKED: String(stats.blocked),
        PARTICIPANTS_FRONTMATTER: buildParticipantsFrontmatter(participants),
        PARTICIPANTS_SECTION: buildParticipantsSection(participants),
        ENTRIES_SECTION: buildEntriesSection(participants),
        TASK_HIGHLIGHTS_SECTION: buildTaskHighlights(tasks),
        TASK_SNAPSHOT_COUNT: String(tasks.length),
    });

    ensureDir(targetFile);
    fs.writeFileSync(targetFile, rendered, 'utf8');
    console.log('🗓️  Daily gerado com sucesso!');
    console.log(`   • Arquivo: ${path.relative(PROJECT_ROOT, targetFile)}`);
    console.log(`   • Participantes sugeridos: ${participants.length}`);
    console.log(`   • Snapshot de tasks: ${tasks.length}`);
}

try {
    main();
} catch (error) {
    console.error('❌ Erro ao criar daily:', error.message);
    process.exit(1);
}
