#!/usr/bin/env node
/**
 * Avalia prioridades a partir das tasks/queue/report atuais.
 * Saída padrão: tabela resumida. Use --format json para JSON string.
 */

const fs = require('fs');
const path = require('path');

const root = process.cwd();
const dataDir = path.join(root, '.ai-doc/data');
const tasksDir = path.join(dataDir, 'tasks');
const autopriorityDir = path.join(dataDir, 'autopriority');
const criteriaPath = path.join(autopriorityDir, 'criteria.json');
const signalsLogPath = path.join(autopriorityDir, 'signals-log.json');

const args = parseArgs(process.argv.slice(2));
const outputFormat = args.format || 'table';
const topN = args.top ? Number(args.top) : null;

main();

function main() {
    const items = readTasks(tasksDir);
    const criteria = readCriteria(criteriaPath);

    if (!criteria.length) {
        console.error('⚠️ Nenhum critério ativo em criteria.json');
        process.exit(1);
    }

    const ranked = items
        .map((item) => evaluateItem(item, criteria))
        .sort((a, b) => b.score - a.score);

    const sliced = topN ? ranked.slice(0, topN) : ranked;

    writeSignalsLog(signalsLogPath, ranked);

    if (outputFormat === 'json') {
        console.log(JSON.stringify(sliced, null, 2));
    } else {
        printTable(sliced);
    }
}

function readTasks(dir) {
    if (!fs.existsSync(dir)) return [];
    const files = fs.readdirSync(dir).filter((file) => file.endsWith('.md'));
    const now = Date.now();

    return files.map((filename) => {
        const filePath = path.join(dir, filename);
        const content = fs.readFileSync(filePath, 'utf-8');

        const meta = extractFrontmatter(content);
        const ageHours = ((now - new Date(meta.start_date).getTime()) / 36e5) || 0;
        const inQueue = checkQueueForTask(filename);

        return {
            id: filename.replace('.md', ''),
            filePath,
            priority: meta.priority || 'normal',
            status: meta.status || 'in_progress',
            age_hours: Number(ageHours.toFixed(2)),
            in_queue: inQueue,
        };
    });
}

function checkQueueForTask(taskFilename) {
    const queueFile = path.join(dataDir, 'queue/queue.md');
    const inboxDir = path.join(dataDir, 'queue/inbox');
    const taskId = taskFilename.replace('.md', '');

    if (fs.existsSync(queueFile)) {
        const content = fs.readFileSync(queueFile, 'utf-8');
        if (content.includes(taskId)) return true;
    }

    if (fs.existsSync(inboxDir)) {
        const files = fs.readdirSync(inboxDir).filter((f) => f.endsWith('.md'));
        for (const file of files) {
            const fileContent = fs.readFileSync(path.join(inboxDir, file), 'utf-8');
            if (fileContent.includes(taskId)) return true;
        }
    }

    return false;
}

function readCriteria(criteriaPath) {
    if (!fs.existsSync(criteriaPath)) return [];
    try {
        return JSON.parse(fs.readFileSync(criteriaPath, 'utf-8')).filter((c) => c.status !== 'archived');
    } catch (err) {
        console.error('Erro ao ler criteria.json:', err.message);
        return [];
    }
}

function evaluateItem(item, criteria) {
    let score = 0;
    const reasons = [];

    criteria.forEach((criterion) => {
        if (matches(item, criterion.condition)) {
            score += Number(criterion.weight || 1);
            reasons.push(`${criterion.id} (+${criterion.weight || 1})`);
        }
    });

    return { ...item, score, reasons };
}

function matches(item, condition) {
    if (!condition) return false;
    const fieldValue = item[condition.field];
    const target = condition.value;

    switch (condition.operator) {
        case '==':
            return fieldValue === target;
        case '!=':
            return fieldValue !== target;
        case '>':
            return Number(fieldValue) > Number(target);
        case '>=':
            return Number(fieldValue) >= Number(target);
        case '<':
            return Number(fieldValue) < Number(target);
        case '<=':
            return Number(fieldValue) <= Number(target);
        case 'includes':
            return Array.isArray(fieldValue) && fieldValue.includes(target);
        default:
            return false;
    }
}

function extractFrontmatter(content) {
    if (!content.startsWith('---')) return {};
    const end = content.indexOf('---', 3);
    if (end === -1) return {};
    const block = content.substring(3, end).trim();
    const meta = {};
    block.split('\n').forEach((line) => {
        const [key, ...rest] = line.split(':');
        if (!key) return;
        meta[key.trim()] = rest.join(':').trim();
    });
    return meta;
}

function printTable(items) {
    console.log('📊 Ranking de Prioridades');
    items.forEach((item, index) => {
        const reasons = item.reasons.length ? item.reasons.join(', ') : 'sem critérios';
        console.log(`${index + 1}. ${item.id} — score ${item.score} — ${reasons}`);
    });
}

function writeSignalsLog(filePath, rankedItems) {
    const entry = {
        timestamp: new Date().toISOString(),
        results: rankedItems.slice(0, 10),
    };

    const history = fs.existsSync(filePath)
        ? JSON.parse(fs.readFileSync(filePath, 'utf-8'))
        : [];

    history.push(entry);
    fs.writeFileSync(filePath, JSON.stringify(history.slice(-50), null, 2));
}

function parseArgs(argv) {
    const options = {};
    argv.forEach((arg) => {
        if (arg.startsWith('--')) {
            const [key, value] = arg.slice(2).split('=');
            options[key] = value ?? true;
        }
    });
    return options;
}
