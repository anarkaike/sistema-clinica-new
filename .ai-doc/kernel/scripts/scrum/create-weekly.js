#!/usr/bin/env node

import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';

const PROJECT_ROOT = process.cwd();
const SCRUM_ROOT = path.join(PROJECT_ROOT, '.ai-doc/data/scrum');
const DAILY_ROOT = path.join(SCRUM_ROOT, 'daily');
const WEEKLY_ROOT = path.join(SCRUM_ROOT, 'weekly');
const TEMPLATE_PATH = path.join(PROJECT_ROOT, '.ai-doc/ai-modules/___templates/assets/tmp--scrum-weekly.md');
const CONFIG_FILE = path.join(PROJECT_ROOT, '.ai-doc/data/memory/system-config.json');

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

function ensureDir(filePath) {
    const dir = path.dirname(filePath);
    if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
    }
}

function toISODate(date) {
    return date.toISOString().split('T')[0];
}

function startOfISOWeek(date) {
    const result = new Date(date);
    const day = result.getDay();
    const diff = (day + 6) % 7; // Monday as start
    result.setDate(result.getDate() - diff);
    result.setHours(0, 0, 0, 0);
    return result;
}

function addDays(date, amount) {
    const result = new Date(date);
    result.setDate(result.getDate() + amount);
    return result;
}

function getISOWeekNumber(date) {
    const temp = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
    const dayNum = temp.getUTCDay() || 7;
    temp.setUTCDate(temp.getUTCDate() + 4 - dayNum);
    const yearStart = new Date(Date.UTC(temp.getUTCFullYear(), 0, 1));
    return Math.ceil((((temp - yearStart) / 86400000) + 1) / 7);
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

function loadDaily(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const filePath = path.join(DAILY_ROOT, String(year), month, `${day}.md`);

    if (!fs.existsSync(filePath)) return null;

    try {
        const content = fs.readFileSync(filePath, 'utf8');
        const parsed = matter(content);
        return {
            path: filePath,
            data: parsed.data || {},
            content: parsed.content,
        };
    } catch (error) {
        console.warn(`⚠️  Falha ao ler ${filePath}: ${error.message}`);
        return null;
    }
}

function collectDailyRange(start, end) {
    const days = [];
    let cursor = new Date(start);
    while (cursor <= end) {
        const daily = loadDaily(cursor);
        if (daily) {
            days.push({ date: new Date(cursor), ...daily });
        }
        cursor = addDays(cursor, 1);
    }
    return days;
}

function sumStats(records) {
    return records.reduce(
        (acc, daily) => {
            const stats = daily.data?.stats || {};
            acc.completed += Number(stats.completed || 0);
            acc.in_progress += Number(stats.in_progress || 0);
            acc.blocked += Number(stats.blocked || 0);
            return acc;
        },
        { completed: 0, in_progress: 0, blocked: 0 },
    );
}

function collectParticipants(records) {
    const set = new Set();
    records.forEach((daily) => {
        const participants = daily.data?.participants || [];
        participants.forEach((p) => {
            if (typeof p === 'string' && p.trim().length > 0) {
                set.add(p.trim());
            }
        });
    });
    return Array.from(set);
}

function buildParticipantsFrontmatter(participants) {
    if (!participants.length) return '  - "AI-OrionZen — Junio Vitorino"';
    return participants.map((p) => `  - "${p.replace(/"/g, "'")}"`).join('\n');
}

function buildParticipantsSection(participants) {
    if (!participants.length) {
        return '- AI-OrionZen — Junio Vitorino';
    }

    return participants.map((participant) => {
        return `- ${participant}`;
    }).join('\n');
}

function buildReferences(records) {
    if (!records.length) {
        return {
            frontmatter: '  - "Nenhum daily encontrado"',
            section: '- Nenhum daily encontrado para o período.',
        };
    }

    const frontmatter = records
        .map((daily) => `  - "@scrum/${path.relative(SCRUM_ROOT, daily.path)}"`)
        .join('\n');

    const section = records
        .map((daily) => {
            const rel = path.relative(PROJECT_ROOT, daily.path);
            const dateLabel = toISODate(daily.date);
            return `- [${dateLabel}](${rel})`;
        })
        .join('\n');

    return {
        frontmatter,
        section,
    };
}

function buildHighlights(dailies, stats, rangeStart, rangeEnd) {
    const totalDays = Math.floor((rangeEnd - rangeStart) / 86400000) + 1;
    const recordedDays = dailies.length;
    const highlightLines = [
        `- Dailies registrados: ${recordedDays}/${totalDays}`,
        `- Entregas concluídas: ${stats.completed}`,
        `- Itens em progresso: ${stats.in_progress}`,
        `- Bloqueios registrados: ${stats.blocked}`,
    ];
    return highlightLines.join('\n');
}

function buildSentiment(stats, config) {
    const total = stats.completed + stats.in_progress + stats.blocked || 1;
    const blockedRatio = stats.blocked / total;
    const thresholds = config?.scrum_automation?.sentiment_thresholds || {
        risk: 0.3,
        warning: 0.15,
    };

    if (blockedRatio >= thresholds.risk) {
        return { code: 'critical', summary: '- ⚠️ Semana com bloqueios altos. Priorizar remoção de impedimentos.' };
    }
    if (blockedRatio >= thresholds.warning) {
        return { code: 'watch', summary: '- 🚨 Alguns bloqueios detectados. Monitorar closely.' };
    }
    return { code: 'steady', summary: '- 😎 Cadência saudável, sem bloqueios relevantes.' };
}

function buildNextFocus(stats) {
    if (stats.blocked > 0) {
        return '- Remover bloqueios antes da próxima sprint review.\n- Revisitar pairing entre IAs para mitigar filas.';
    }
    if (stats.completed < stats.in_progress) {
        return '- Converter itens em progresso em entregas fechadas.\n- Garantir handover registrado no blog/dailies.';
    }
    return '- Continuar cadência atual.\n- Preparar resumo mensal com evidências técnicas e não técnicas.';
}

function renderTemplate(template, replacements) {
    return template.replace(/{{\s*([A-Z0-9_]+)\s*}}/g, (_, key) => {
        if (Object.prototype.hasOwnProperty.call(replacements, key)) {
            return replacements[key];
        }
        return `{{${key}}}`;
    });
}

function main() {
    const args = parseArgs(process.argv.slice(2));
    if (!fs.existsSync(TEMPLATE_PATH)) {
        throw new Error(`Template não encontrado em ${TEMPLATE_PATH}`);
    }

    const referenceDate = args.date ? new Date(args.date) : new Date();
    if (Number.isNaN(referenceDate.getTime())) {
        throw new Error(`Data inválida informada: ${args.date}`);
    }

    const weekStart = startOfISOWeek(referenceDate);
    const weekEnd = addDays(weekStart, 6);
    const weekNumber = getISOWeekNumber(referenceDate);
    const weekLabel = `${weekStart.getFullYear()}-W${String(weekNumber).padStart(2, '0')}`;

    const targetFile = path.join(
        WEEKLY_ROOT,
        String(weekStart.getFullYear()),
        `week-${String(weekNumber).padStart(2, '0')}.md`,
    );

    if (fs.existsSync(targetFile) && !args.force) {
        console.log(`ℹ️  Weekly já existe em ${path.relative(PROJECT_ROOT, targetFile)}. Use --force para sobrescrever.`);
        return;
    }

    const dailies = collectDailyRange(weekStart, weekEnd);
    const stats = sumStats(dailies);
    const participants = collectParticipants(dailies);
    const references = buildReferences(dailies);
    const highlights = buildHighlights(dailies, stats, weekStart, weekEnd);
    const config = safeJson(CONFIG_FILE, {});
    const sentiment = buildSentiment(stats, config);
    const perspective = config?.analysis_profile?.default_perspective || 'operations';
    const nextFocus = buildNextFocus(stats);

    const template = fs.readFileSync(TEMPLATE_PATH, 'utf8');
    const rendered = renderTemplate(template, {
        WEEK_LABEL: weekLabel,
        RANGE_START: toISODate(weekStart),
        RANGE_END: toISODate(weekEnd),
        DAILY_COUNT: String(dailies.length),
        COMPLETED: String(stats.completed),
        IN_PROGRESS: String(stats.in_progress),
        BLOCKED: String(stats.blocked),
        PARTICIPANTS_FRONTMATTER: buildParticipantsFrontmatter(participants),
        PARTICIPANTS_SECTION: buildParticipantsSection(participants),
        HIGHLIGHTS_SECTION: highlights,
        SENTIMENT_SUMMARY: sentiment.summary,
        SENTIMENT_CODE: sentiment.code,
        ANALYSIS_PERSPECTIVE: perspective,
        NEXT_FOCUS_SECTION: nextFocus,
        REFERENCES_FRONTMATTER: references.frontmatter,
        REFERENCES_SECTION: references.section,
    });

    ensureDir(targetFile);
    fs.writeFileSync(targetFile, rendered, 'utf8');
    console.log('📆 Weekly gerado com sucesso!');
    console.log(`   • Arquivo: ${path.relative(PROJECT_ROOT, targetFile)}`);
    console.log(`   • Dailies encontrados: ${dailies.length}`);
}

try {
    main();
} catch (error) {
    console.error('❌ Erro ao criar weekly:', error.message);
    process.exit(1);
}
