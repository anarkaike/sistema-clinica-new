#!/usr/bin/env node

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import matter from 'gray-matter';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PROJECT_ROOT = path.resolve(__dirname, '../../../..');
const TEMPLATE_PATH = path.join(PROJECT_ROOT, '.ai-doc/ai-modules/___templates/assets/tmp--blog-post.md');
const BLOG_ROOT = path.join(PROJECT_ROOT, '.ai-doc/data/blog');
const TASKS_DIR = path.join(PROJECT_ROOT, '.ai-doc/data/tasks');
const PRESENCE_FILE = path.join(PROJECT_ROOT, '.ai-doc/data/live-state/presence.json');
const SYSTEM_CONFIG = path.join(PROJECT_ROOT, '.ai-doc/data/memory/system-config.json');

function loadJsonSafe(filePath, fallback = {}) {
    try {
        if (!fs.existsSync(filePath)) return fallback;
        return JSON.parse(fs.readFileSync(filePath, 'utf8'));
    } catch (error) {
        console.warn(`⚠️  Não foi possível ler ${filePath}: ${error.message}`);
        return fallback;
    }
}

function slugify(text) {
    return text
        .normalize('NFKD')
        .replace(/[^\w\s-]/g, '')
        .trim()
        .toLowerCase()
        .replace(/\s+/g, '-')
        .replace(/-+/g, '-')
        .replace(/^-|-$/g, '');
}

function ensureDir(filePath) {
    const dir = path.dirname(filePath);
    if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
    }
}

function parseArgs(argv) {
    const parsed = {};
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
    return parsed;
}

function readTasks(limit = 6) {
    if (!fs.existsSync(TASKS_DIR)) return [];
    return fs.readdirSync(TASKS_DIR)
        .filter((name) => name.endsWith('.md') && name.toLowerCase() !== 'readme.md')
        .map((name) => {
            const fullPath = path.join(TASKS_DIR, name);
            const content = fs.readFileSync(fullPath, 'utf8');
            const { data, content: body } = matter(content);
            return {
                file: name,
                slug: name.replace('.md', ''),
                frontmatter: data || {},
                body,
                updatedAt: fs.statSync(fullPath).mtimeMs,
            };
        })
        .sort((a, b) => b.updatedAt - a.updatedAt)
        .slice(0, limit);
}

function summarizeTasks(tasks) {
    if (!tasks.length) {
        return {
            tech: '- Sem tasks recentes registradas.',
            nonTech: '- Ainda sem entregas registradas nesta janela.',
            sources: '- Nenhuma fonte registrada.',
        };
    }

    const techLines = tasks.map((task) => {
        const status = task.frontmatter.status || 'unknown';
        const objective = task.frontmatter.objective || '';
        return `- **${task.slug}** (${status}) ${objective ? `— ${objective}` : ''}`;
    });

    const owners = Array.from(
        new Set(
            tasks
                .map((task) => task.frontmatter.owner)
                .filter((owner) => typeof owner === 'string' && owner.trim().length > 0),
        ),
    );

    const nonTechLines = [
        `- Equipe ativa: ${owners.length ? owners.join(', ') : 'sem owners definidos.'}`,
        `- Entregas concluídas: ${tasks.filter((task) => (task.frontmatter.status || '').toLowerCase() === 'done').length}`,
        `- Itens em progresso: ${tasks.filter((task) => (task.frontmatter.status || '').toLowerCase() !== 'done').length}`,
    ];

    const sourceLines = tasks.map((task) => `- @tasks/${task.file}`);

    return {
        tech: techLines.join('\n'),
        nonTech: nonTechLines.join('\n'),
        sources: sourceLines.join('\n'),
    };
}

function renderTemplate(template, variables) {
    return template.replace(/{{\s*([A-Z0-9_]+)\s*}}/g, (_, key) => {
        if (Object.prototype.hasOwnProperty.call(variables, key)) {
            return variables[key];
        }
        return `{{${key}}}`;
    });
}

function main() {
    if (!fs.existsSync(TEMPLATE_PATH)) {
        throw new Error(`Template não encontrado em ${TEMPLATE_PATH}`);
    }

    const args = parseArgs(process.argv.slice(2));
    const config = loadJsonSafe(SYSTEM_CONFIG, {});
    const blogCfg = config.blog_publisher || {};
    const presence = loadJsonSafe(PRESENCE_FILE, {});

    const now = args.date ? new Date(args.date) : new Date();
    if (Number.isNaN(now.getTime())) {
        throw new Error(`Data inválida informada: ${args.date}`);
    }

    const isoDate = now.toISOString();
    const dateLabel = isoDate.split('T')[0];
    const title = args.title || `${blogCfg.title_prefix || 'Cronicando o Kernel'} - ${dateLabel}`;
    const persona = args.persona || presence.current_identity || blogCfg.default_persona || 'AI-OrionZen';
    const dev = args.dev || presence.current_dev || blogCfg.default_dev || 'Junio Vitorino';
    const mode = (args.mode || blogCfg.default_mode || 'hybrid').toLowerCase();
    const slugBase = slugify(title);

    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const targetFile =
        args.output ||
        path.join(BLOG_ROOT, `${year}`, `${month}`, `${dateLabel}-${slugBase || 'post'}.md`);

    ensureDir(targetFile);

    const tasks = readTasks(blogCfg.tasks_sample_size || 6);
    const summaries = summarizeTasks(tasks);

    const devPrompt =
        args.reviewPrompt ||
        blogCfg.dev_prompt ||
        'Por favor, complemente com percepções humanas e confirme o tom final.';

    const devReview = [
        `> **Pergunta para ${dev}**`,
        `> ${devPrompt}`,
        `> `,
        `> Checklist: confirme fatos, adicione exemplos e assine.`,
    ].join('\n');

    const variables = {
        TITLE: title,
        PUBLISHED_AT: isoDate,
        MODE: mode,
        PERSONA: persona,
        DEV: dev,
        SOURCES: summaries.sources,
        TECH_LAYER: summaries.tech,
        NON_TECH_LAYER: summaries.nonTech,
        DEV_REVIEW: devReview,
    };

    const template = fs.readFileSync(TEMPLATE_PATH, 'utf8');
    const rendered = renderTemplate(template, variables);

    fs.writeFileSync(targetFile, rendered, 'utf8');

    console.log('📝 Blog post gerado com sucesso!');
    console.log(`• Título: ${title}`);
    console.log(`• Modo: ${mode}`);
    console.log(`• Arquivo: ${path.relative(PROJECT_ROOT, targetFile)}`);
}

try {
    main();
} catch (error) {
    console.error('❌ Erro ao gerar post do blog:', error.message);
    process.exit(1);
}
