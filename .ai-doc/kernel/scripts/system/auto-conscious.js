#!/usr/bin/env node

import fs from 'fs';
import path from 'path';

const root = process.cwd();
const memoryDir = path.join(root, '.ai-doc/data/memory');
const memoryLogPath = path.join(memoryDir, 'memory-log.md');
const coffeeDir = path.join(root, '.ai-doc/data/coffee-break/moods');

export function logAutoConscious({
    identity = 'AI-ORIONZEN',
    developer = 'Junio Vitorino',
    command,
    phase = 'start',
    mood = '🔍 atento',
    focus = 'N/D',
    signals = [],
    nextSteps = '',
    note = '',
}) {
    ensureDir(memoryDir);
    ensureDir(coffeeDir);

    const timestamp = new Date().toISOString();
    const header = `### ${timestamp} — Auto-Conscience (${command})`;
    const lines = [
        '',
        header,
        `- Identidade: ${identity}`,
        `- Dev: ${developer}`,
        `- Fase: ${phase}`,
        `- Humor: ${mood}`,
        `- Foco: ${focus}`,
        signals.length ? ['- Sinais vitais:', ...signals.map((s) => `  - ${s}`)].join('\n') : '- Sinais vitais: —',
        nextSteps ? `- Próximas ações: ${nextSteps}` : '',
        note ? `- Nota: ${note}` : '',
    ].filter(Boolean);

    fs.appendFileSync(memoryLogPath, lines.join('\n') + '\n', 'utf-8');

    const moodFile = path.join(coffeeDir, `${identity}.md`);
    const moodEntry = [
        `### ${timestamp}`,
        `- Mood: ${mood}`,
        `- Foco: ${focus}`,
        signals.length ? `- Sinais: ${signals.join(' | ')}` : undefined,
        nextSteps ? `- Próximas ações: ${nextSteps}` : undefined,
        note ? `- Nota: ${note}` : undefined,
        '',
    ]
        .filter(Boolean)
        .join('\n');

    fs.appendFileSync(moodFile, moodEntry, 'utf-8');
}

function ensureDir(dir) {
    if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
    }
}

function parseArgs(argv = []) {
    const args = {};
    argv.forEach((arg) => {
        if (!arg.startsWith('--')) return;
        const [key, ...rest] = arg.slice(2).split('=');
        const value = rest.length ? rest.join('=') : true;
        args[key] = value;
    });
    if (args.signals && typeof args.signals === 'string') {
        args.signals = args.signals.split(';').map((item) => item.trim()).filter(Boolean);
    }
    return args;
}

if (import.meta.url === `file://${process.argv[1]}`) {
    const args = parseArgs(process.argv.slice(2));
    logAutoConscious(args);
    console.log('🧠 Registro de auto-consciência salvo.');
}

export default logAutoConscious;
