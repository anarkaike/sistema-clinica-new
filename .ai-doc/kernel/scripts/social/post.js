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

async function promptEntry() {
    const answers = await inquirer.prompt([
        {
            type: 'input',
            name: 'agent',
            message: 'Qual identidade está postando? (ex.: AI-INUYASHA)',
            validate: (value) => value.trim().length > 0 || 'Informe uma identidade válida'
        },
        {
            type: 'input',
            name: 'mood',
            message: 'Mood / humor atual (ex.: 😎 confiante)',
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
            default: ''
        },
        {
            type: 'input',
            name: 'task',
            message: 'Task atual (arquivo .md ou ID ClickUp) (opcional)',
            default: ''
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
    const entry = await promptEntry();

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
