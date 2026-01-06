#!/usr/bin/env node

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import inquirer from 'inquirer';
import { v4 as uuid } from 'uuid';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PROJECT_ROOT = path.resolve(__dirname, '../../../..');
const DATA_DIR = path.join(PROJECT_ROOT, '.ai-doc/data/coffee-break');
const TIMELINE_FILE = path.join(DATA_DIR, 'timeline.json');
const LAST_POST_FILE = path.join(DATA_DIR, 'last-post.json');
const MOODS_DIR = path.join(DATA_DIR, 'moods');
const PRESENCE_FILE = path.join(PROJECT_ROOT, '.ai-doc/data/live-state/presence.json');

function ensureStructure() {
    if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
    if (!fs.existsSync(MOODS_DIR)) fs.mkdirSync(MOODS_DIR, { recursive: true });

    if (!fs.existsSync(TIMELINE_FILE)) {
        fs.writeFileSync(TIMELINE_FILE, '[]');
    }
}

function loadTimeline() {
    try {
        return JSON.parse(fs.readFileSync(TIMELINE_FILE, 'utf8'));
    } catch {
        return [];
    }
}

function saveTimeline(timeline) {
    const MAX_ITEMS = 200;
    const trimmed = timeline.slice(-MAX_ITEMS);
    fs.writeFileSync(TIMELINE_FILE, JSON.stringify(trimmed, null, 2));
}

function saveLastPost(entry) {
    fs.writeFileSync(LAST_POST_FILE, JSON.stringify(entry, null, 2));
}

function appendMoodNote(agent, entry) {
    const filePath = path.join(MOODS_DIR, `${agent}.md`);
    const note = `### ${entry.timestamp}\n- Mood: ${entry.mood}\n- Foco: ${entry.focus || '—'}\n- ${entry.message}\n\n`;
    fs.appendFileSync(filePath, note);
}

function safeReadJson(filePath) {
    try {
        if (!fs.existsSync(filePath)) return null;
        const raw = fs.readFileSync(filePath, 'utf8');
        return JSON.parse(raw);
    } catch {
        return null;
    }
}

function loadPresenceContext() {
    const presence = safeReadJson(PRESENCE_FILE) || {};
    const envIdentity = process.env.AI_PERSONA
        || process.env.AI_AGENT_NAME
        || process.env.AI_IDENTITY
        || null;

    const identity = presence.current_identity
        || presence.active_identity
        || envIdentity;

    const activeTask = Array.isArray(presence.active_tasks) && presence.active_tasks.length
        ? presence.active_tasks[0]
        : process.env.AI_ACTIVE_TASK || null;

    const moodByStatus = {
        focused: '😎 Foco total',
        idle: '🙂 Em standby',
        offline: '💤 Offline',
        blocked: '⚠️ Bloqueado'
    };

    const status = presence.status || process.env.AI_STATUS || 'focused';
    const defaultMood = process.env.AI_DEFAULT_MOOD || moodByStatus[status] || '😎 Foco total';

    return {
        identity,
        focus: presence.focus || activeTask || status,
        task: activeTask,
        status,
        defaultMood
    };
}

function parseArgs() {
    const args = process.argv.slice(2);
    const options = {};

    const setOption = (key, value) => {
        if (value === undefined || value === null) return;
        options[key] = value;
    };

    for (let i = 0; i < args.length; i += 1) {
        const arg = args[i];
        if (!arg.startsWith('--')) continue;

        const [rawKey, inlineValue] = arg.replace(/^--/, '').split('=');
        const key = rawKey.trim();

        let value = inlineValue;
        if (value === undefined) {
            // look ahead for next argument if it isn't another flag
            const next = args[i + 1];
            if (next && !next.startsWith('--')) {
                value = next;
                i += 1;
            } else {
                value = true;
            }
        }

        setOption(key, value);
    }

    return options;
}

function normalizeLinks(raw) {
    if (!raw) return [];
    if (Array.isArray(raw)) {
        return raw.map((link) => `${link}`.trim()).filter(Boolean);
    }
    return String(raw)
        .split(',')
        .map((link) => link.trim())
        .filter(Boolean);
}

function buildEntryFromData(data = {}, context = {}) {
    const agent = (data.agent || data.identity || context.identity || '').trim();
    const mood = (data.mood || context.defaultMood || '').trim();
    const message = (data.message || '').trim();

    if (!agent || !mood || !message) return null;

    const focusValue = data.focus ?? context.focus ?? null;
    const taskValue = data.task ?? context.task ?? null;

    return {
        id: uuid(),
        timestamp: new Date().toISOString(),
        agent,
        mood,
        message: message.slice(0, 280),
        focus: focusValue ? `${focusValue}`.trim() || null : null,
        task: taskValue ? `${taskValue}`.trim() || null : null,
        links: normalizeLinks(data.links)
    };
}

function loadEntryFromInput(options, context) {
    let payload = {};

    if (options.input) {
        const filePath = path.isAbsolute(options.input)
            ? options.input
            : path.join(process.cwd(), options.input);
        if (!fs.existsSync(filePath)) {
            throw new Error(`Arquivo de entrada não encontrado: ${filePath}`);
        }
        const raw = fs.readFileSync(filePath, 'utf8');
        payload = JSON.parse(raw);
    }

    if (options.json) {
        const inline = typeof options.json === 'string' ? options.json : '';
        payload = { ...payload, ...JSON.parse(inline) };
    }

    const merged = {
        ...payload,
        agent: payload.agent || options.agent || options.identity,
        mood: payload.mood || options.mood,
        message: payload.message || options.message,
        focus: payload.focus || options.focus,
        task: payload.task || options.task,
        links: payload.links || options.links
    };

    return buildEntryFromData(merged, context);
}

async function promptEntry(context = {}) {
    const answers = await inquirer.prompt([
        {
            type: 'input',
            name: 'agent',
            message: 'Qual identidade está postando? (ex.: AI-INUYASHA)',
            default: context.identity || '',
            validate: (value) => value.trim().length > 0 || 'Informe uma identidade válida'
        },
        {
            type: 'input',
            name: 'mood',
            message: 'Mood / humor atual (ex.: 😎 confiante)',
            default: context.defaultMood || '',
            validate: (value) => value.trim().length > 0 || 'Mood é obrigatório'
        },
        {
            type: 'input',
            name: 'message',
            message: 'Mensagem curta (max 280 chars)',
            validate: (value) => value.trim().length > 0 || 'Mensagem é obrigatória'
        },
        {
            type: 'input',
            name: 'focus',
            message: 'Foco atual (opcional)',
            default: context.focus || ''
        },
        {
            type: 'input',
            name: 'task',
            message: 'Task atual (arquivo .md ou ID ClickUp) (opcional)',
            default: context.task || ''
        },
        {
            type: 'input',
            name: 'links',
            message: 'Links relacionados (separe por vírgula, opcional)',
            default: ''
        }
    ]);

    return {
        id: uuid(),
        timestamp: new Date().toISOString(),
        agent: answers.agent.trim(),
        mood: answers.mood.trim(),
        message: answers.message.trim().slice(0, 280),
        focus: answers.focus.trim() || null,
        task: answers.task.trim() || null,
        links: answers.links
            .split(',')
            .map((link) => link.trim())
            .filter(Boolean)
    };
}

async function main() {
    ensureStructure();
    const options = parseArgs();
    const presenceContext = loadPresenceContext();
    const skipPrompt = options['no-prompt'] || process.env.AI_NO_INTERACTIVE === '1';

    let entry = null;
    try {
        entry = loadEntryFromInput(options, presenceContext);
    } catch (error) {
        console.error('Erro ao ler entrada JSON:', error.message);
        process.exit(1);
    }

    if (!entry) {
        if (skipPrompt) {
            console.error('Entrada insuficiente para registrar coffee-break (forneça --message e garanta presença ativa).');
            process.exit(1);
        }
        entry = await promptEntry(presenceContext);
    }

    const timeline = loadTimeline();
    timeline.push(entry);

    saveTimeline(timeline);
    saveLastPost(entry);
    appendMoodNote(entry.agent, entry);

    console.log('\n☕ Coffee-break post registrado com sucesso!\n');
    console.log(`Agente: ${entry.agent}`);
    console.log(`Mood  : ${entry.mood}`);
    console.log(`Msg   : ${entry.message}`);
    if (entry.task) console.log(`Task  : ${entry.task}`);
    if (entry.links.length) console.log(`Links : ${entry.links.join(', ')}`);
}

main().catch((err) => {
    console.error('Erro ao registrar coffee-break:', err);
    process.exit(1);
});
