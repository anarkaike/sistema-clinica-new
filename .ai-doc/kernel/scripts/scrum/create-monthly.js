#!/usr/bin/env node

import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';

const PROJECT_ROOT = process.cwd();
const SCRUM_ROOT = path.join(PROJECT_ROOT, '.ai-doc/data/scrum');
const DAILY_ROOT = path.join(SCRUM_ROOT, 'daily');
const WEEKLY_ROOT = path.join(SCRUM_ROOT, 'weekly');
const MONTHLY_ROOT = path.join(SCRUM_ROOT, 'monthly');
const TEMPLATE_PATH = path.join(PROJECT_ROOT, '.ai-doc/ai-modules/___templates/assets/tmp--scrum-monthly.md');
const CONFIG_FILE = path.join(PROJECT_ROOT, '.ai-doc/data/memory/system-config.json');
const BLOG_DIR = path.join(PROJECT_ROOT, '.ai-doc/data/blog');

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

function safeJson(filePath, fallback = {}) {
    try {
        if (!fs.existsSync(filePath)) return fallback;
        return JSON.parse(fs.readFileSync(filePath, 'utf8'));
    } catch (error) {
        console.warn(`⚠️  Não foi possível ler ${filePath}: ${error.message}`);
        return fallback;
    }
}

function listFilesRecursive(dir, filterFn) {
    if (!fs.existsSync(dir)) return [];
    const entries = fs.readdirSync(dir, { withFileTypes: true });
    const result = [];
    entries.forEach((entry) => {
        const fullPath = path.join(dir, entry.name);
        if (entry.isDirectory()) {
            result.push(...listFilesRecursive(fullPath, filterFn));
        } else if (filterFn(fullPath)) {
            result.push(fullPath);
        }
    });
    return result;
}

function toISODate(date) {
    return date.toISOString().split('T')[0];
}

function parseDaily(filePath) {
    try {
        const content = fs.readFileSync(filePath, 'utf8');
        const parsed = matter(content);
        const rel = path.relative(SCRUM_ROOT, filePath);
        const dateMatch = rel.match(/daily\/(\d{4})\/(\d{2})\/(\d{2})\.md$/);
        const date = dateMatch ? new Date(`${dateMatch[1]}-${dateMatch[2]}-${dateMatch[3]}`) : new Date();
        return {
            date,
            frontmatter: parsed.data || {},
            path: filePath,
        };
    } catch (error) {
        console.warn(`⚠️  Falha ao ler ${filePath}: ${error.message}`);
        return null;
    }
}

function parseWeekly(filePath) {
    try {
        const content = fs.readFileSync(filePath, 'utf8');
        const parsed = matter(content);
        const rel = path.relative(SCRUM_ROOT, filePath);
        const match = rel.match(/weekly\/(\d{4})\/week-(\d{2})\.md$/);
        const year = match ? Number(match[1]) : new Date().getFullYear();
        const week = match ? Number(match[2]) : 1;
        return {
            year,
            week,
            frontmatter: parsed.data || {},
            path: filePath,
        };
    } catch (error) {
        console.warn(`⚠️  Falha ao ler ${filePath}: ${error.message}`);
        return null;
    }
}

function collectDailiesForMonth(year, monthIndex) {
    const folder = path.join(DAILY_ROOT, String(year), String(monthIndex + 1).padStart(2, '0'));
    return listFilesRecursive(folder, (file) => file.endsWith('.md'))
        .map(parseDaily)
        .filter(Boolean);
}

function collectWeekliesForMonth(year, monthIndex) {
    const folder = path.join(WEEKLY_ROOT, String(year));
    return listFilesRecursive(folder, (file) => file.endsWith('.md'))
        .map(parseWeekly)
        .filter(Boolean)
        .filter((weekly) => {
            const start = new Date(weekly.frontmatter?.range?.start || `${year}-01-01`);
            return start.getMonth() === monthIndex;
        });
}

function collectBlogHighlights(year, monthIndex) {
    const monthFolder = path.join(BLOG_DIR, String(year), String(monthIndex + 1).padStart(2, '0'));
    if (!fs.existsSync(monthFolder)) return { execSummary: '- Sem posts publicados.', tech: '- Sem posts.', biz: '- Sem posts.' };

    const posts = fs.readdirSync(monthFolder)
        .filter((file) => file.endsWith('.md'))
        .map((file) => path.join(monthFolder, file));

    if (!posts.length) {
        return { execSummary: '- Sem posts publicados.', tech: '- Sem posts.', biz: '- Sem posts.' };
    }

    const summaries = posts.map((file) => {
        const content = fs.readFileSync(file, 'utf8');
        const parsed = matter(content);
        const title = parsed.data?.title || path.basename(file);
        return `- ${title} (@blog/${path.relative(BLOG_DIR, file)})`;
    });

    return {
        execSummary: summaries.slice(0, 3).join('\n'),
        tech: summaries.join('\n'),
        biz: summaries.join('\n'),
    };
}

function aggregateStats(dailies) {
    return dailies.reduce(
        (acc, daily) => {
            const stats = daily.frontmatter?.stats || {};
            acc.completed += Number(stats.completed || 0);
            acc.in_progress += Number(stats.in_progress || 0);
            acc.blocked += Number(stats.blocked || 0);
            return acc;
        },
        { completed: 0, in_progress: 0, blocked: 0 },
    );
}

function collectParticipants(dailies) {
    const set = new Set();
    dailies.forEach((daily) => {
        const participants = daily.frontmatter?.participants || [];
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
    return participants.map((p) => `  - "${p.replace(/"/g, "'')}"`).join('\n');
}

function buildParticipantsSection(participants) {
    if (!participants.length) {
        return '- AI-OrionZen — Junio Vitorino';
    }

    return participants
        .map((participant) => {
            const clean = (participant || '').trim();
            return `- ${clean}`;
        })
        .join('\n');
}

function buildReferences(dailies, weeklies) {
    const dailyRefs = dailies
        .map((daily) => `  - "@scrum/${path.relative(SCRUM_ROOT, daily.path)}"`)
        .join('\n')
        || '  - "Sem dailies no período"';

    const weeklyRefs = weeklies
        .map((weekly) => `  - "@scrum/${path.relative(SCRUM_ROOT, weekly.path)}"`)
        .join('\n')
        || '  - "Sem weeklies no período"';

    const dailySection = dailies.length
        ? dailies.map((daily) => `- Daily ${toISODate(daily.date)}`).join('\n')
        : '- Sem dailies listados.';

    const weeklySection = weeklies.length
        ? weeklies.map((weekly) => `- Weekly ${weekly.week}`).join('\n')
        : '- Sem weeklies listados.';

    return {
        frontmatter: `${dailyRefs}\n${weeklyRefs}`,
        section: `${dailySection}\n${weeklySection}`,
    };
}

function renderTemplate(template, replacements) {
    return template.replace(/{{\s*([A-Z0-9_]+)\s*}}/g, (_, key) => {
        if (Object.prototype.hasOwnProperty.call(replacements, key)) {
            return replacements[key];
        }
        return `{{ ${key}}}`;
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

    const year = referenceDate.getFullYear();
    const monthIndex = referenceDate.getMonth();
    const monthLabel = `${year}-${String(monthIndex + 1).padStart(2, '0')}`;
    const rangeStart = new Date(year, monthIndex, 1);
    const rangeEnd = new Date(year, monthIndex + 1, 0);

    const targetFile = path.join(MONTHLY_ROOT, String(year), `${String(monthIndex + 1).padStart(2, '0')}.md`);
    if (fs.existsSync(targetFile) && !args.force) {
        console.log(`ℹ️  Monthly já existe em ${path.relative(PROJECT_ROOT, targetFile)}. Use --force para sobrescrever.`);
        return;
    }

    const dailies = collectDailiesForMonth(year, monthIndex);
    const weeklies = collectWeekliesForMonth(year, monthIndex);
    const stats = aggregateStats(dailies);
    const participants = collectParticipants(dailies);
    const references = buildReferences(dailies, weeklies);
    const blogHighlights = collectBlogHighlights(year, monthIndex);
    const config = safeJson(CONFIG_FILE, {});
    const perspective = config?.analysis_profile?.default_perspective || 'operations';
    const sentimentMap = config?.analysis_profile?.sentiment_map || {};

    const overallSentiment = (() => {
        const total = stats.completed + stats.in_progress + stats.blocked || 1;
        const blockedRatio = stats.blocked / total;
        if (blockedRatio >= 0.3) return 'critical';
        if (blockedRatio >= 0.15) return 'watch';
        return 'steady';
    })();

    const template = fs.readFileSync(TEMPLATE_PATH, 'utf8');
    const rendered = renderTemplate(template, {
        MONTH_LABEL: monthLabel,
        RANGE_START: toISODate(rangeStart),
        RANGE_END: toISODate(rangeEnd),
        DAILY_COUNT: String(dailies.length),
        WEEKLY_COUNT: String(weeklies.length),
        COMPLETED: String(stats.completed),
        IN_PROGRESS: String(stats.in_progress),
        BLOCKED: String(stats.blocked),
        PARTICIPANTS_FRONTMATTER: buildParticipantsFrontmatter(participants),
        PARTICIPANTS_SECTION: buildParticipantsSection(participants),
        REFERENCES_FRONTMATTER: references.frontmatter,
        REFERENCES_SECTION: references.section,
        EXEC_SUMMARY: blogHighlights.execSummary,
        METRICS_SECTION: `- Dailies: ${dailies.length}\n- Weeklies: ${weeklies.length}\n- Entregas concluídas: ${stats.completed}\n- Itens em progresso: ${stats.in_progress}\n- Bloqueios: ${stats.blocked}`,
        SENTIMENT_CODE: overallSentiment,
        SENTIMENT_SUMMARY: `- Sentimento: ${sentimentMap[overallSentiment] || overallSentiment}`,
        TECH_HIGHLIGHTS: blogHighlights.tech,
        BIZ_IMPACT: blogHighlights.biz,
        NEXT_MONTH_FOCUS: '- Consolidar lições aprendidas dos weeklies.\n- Planejar blog posts específicos para stakeholders.',
        ANALYSIS_PERSPECTIVE: perspective,
    });

    ensureDir(targetFile);
    fs.writeFileSync(targetFile, rendered, 'utf8');
    console.log('🗓️  Monthly gerado com sucesso!');
    console.log(`   • Arquivo: ${path.relative(PROJECT_ROOT, targetFile)}`);
    console.log(`   • Dailies no período: ${dailies.length}`);
}

try {
    main();
} catch (error) {
    console.error('❌ Erro ao criar monthly:', error.message);
    process.exit(1);
}
