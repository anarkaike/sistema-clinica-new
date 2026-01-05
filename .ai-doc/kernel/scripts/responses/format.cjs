#!/usr/bin/env node
/**
 * Monta respostas no padrão oficial (header + template + footer).
 * Uso:
 *    node .ai-doc/kernel/scripts/responses/format.cjs --template default \
 *         --data path/to/data.json --out /tmp/resposta.md --set SUMMARY_GOAL="..."
 */

const fs = require('fs');
const path = require('path');
const { generateAutoConsciousness } = require('./auto-consciousness.cjs');

const rootDir = path.resolve(__dirname, '../../../..');
const responsesDir = path.join(rootDir, '.ai-doc/ai-modules/___responses');
const templatesDir = path.join(responsesDir, 'templates');

const templateMap = {
    default: 'tpl--default.md',
    minimal: 'tpl--minimal.md',
    bugfix: 'tpl--bugfix.md',
    proposal: 'tpl--proposal.md'
};

const options = parseArgs(process.argv.slice(2));
const templateKey = options.template.toLowerCase();

if (!templateMap[templateKey]) {
    console.error(`❌ Template desconhecido: ${options.template}. Opções: ${Object.keys(templateMap).join(', ')}`);
    process.exit(1);
}

const templatePath = path.join(templatesDir, templateMap[templateKey]);
if (!fs.existsSync(templatePath)) {
    console.error(`❌ Arquivo de template não encontrado: ${path.relative(rootDir, templatePath)}`);
    process.exit(1);
}

const headerPartial = readFile('_partial-header.md');
const footerPartial = readFile('_partial-footer.md');
const templateContent = fs.readFileSync(templatePath, 'utf-8');

const data = loadData(options);
const rendered = renderTemplate(templateContent, headerPartial, footerPartial, data);

if (options.outFile) {
    fs.writeFileSync(options.outFile, rendered);
    console.log(`✅ Resposta formatada em ${options.outFile}`);
} else {
    process.stdout.write(rendered);
}

function readFile(relativeName) {
    const abs = path.join(responsesDir, relativeName);
    if (!fs.existsSync(abs)) {
        console.error(`❌ Parcial não encontrada: ${path.relative(rootDir, abs)}`);
        process.exit(1);
    }
    return fs.readFileSync(abs, 'utf-8');
}

function loadData(opts) {
    let payload = {};
    if (opts.dataFile) {
        const abs = path.resolve(process.cwd(), opts.dataFile);
        if (!fs.existsSync(abs)) {
            console.error(`❌ Arquivo JSON não encontrado: ${abs}`);
            process.exit(1);
        }
        try {
            payload = JSON.parse(fs.readFileSync(abs, 'utf-8'));
        } catch (err) {
            console.error(`❌ Falha ao ler JSON (${abs}):`, err.message);
            process.exit(1);
        }
    }

    Object.entries(opts.setValues).forEach(([key, value]) => {
        payload[key] = value;
    });

    if (opts.autoConsciousness) {
        return ensureAutoConsciousness(payload);
    }

    return payload;
}

function ensureAutoConsciousness(payload) {
    const keys = ['SELF_AWARE_ITEM_1', 'SELF_AWARE_ITEM_2', 'SELF_AWARE_ITEM_3'];
    const needsGeneration = keys.some((key) => !payload[key]);

    if (!needsGeneration) {
        return payload;
    }

    const insights = generateAutoConsciousness();
    keys.forEach((key) => {
        if (!payload[key] && insights[key]) {
            payload[key] = insights[key];
        }
    });

    return payload;
}

function renderTemplate(rawTemplate, header, footer, vars) {
    const withoutFrontmatter = rawTemplate.replace(/^---[\s\S]*?---\s*/, '');
    const withPartials = withoutFrontmatter
        .replace(/{{>\s*_partial-header\.md\s*}}/g, header.trim())
        .replace(/{{>\s*_partial-footer\.md\s*}}/g, footer.trim());

    return withPartials.replace(/{{\s*([A-Z0-9_]+)\s*}}/g, (_, key) => {
        if (Object.prototype.hasOwnProperty.call(vars, key)) {
            return vars[key];
        }
        return `{{${key}}}`;
    });
}

function parseArgs(argv) {
    const opts = {
        template: 'default',
        dataFile: null,
        outFile: null,
        setValues: {},
        autoConsciousness: true
    };

    for (let i = 0; i < argv.length; i += 1) {
        const arg = argv[i];
        if (arg === '--template' || arg === '-t') {
            opts.template = argv[i + 1];
            i += 1;
        } else if (arg.startsWith('--template=')) {
            opts.template = arg.split('=')[1];
        } else if (arg === '--data' || arg === '--data-file') {
            opts.dataFile = argv[i + 1];
            i += 1;
        } else if (arg.startsWith('--data=')) {
            opts.dataFile = arg.split('=')[1];
        } else if (arg === '--out' || arg === '--output') {
            opts.outFile = argv[i + 1];
            i += 1;
        } else if (arg.startsWith('--out=')) {
            opts.outFile = arg.split('=')[1];
        } else if (arg === '--set') {
            applySet(argv[i + 1], opts.setValues);
            i += 1;
        } else if (arg.startsWith('--set=')) {
            applySet(arg.split('=')[1], opts.setValues);
        } else if (arg === '--auto-consciousness') {
            opts.autoConsciousness = true;
        } else if (arg === '--no-auto-consciousness') {
            opts.autoConsciousness = false;
        }
    }

    if (!opts.template) opts.template = 'default';
    return opts;
}

function applySet(entry, target) {
    if (!entry || !entry.includes('=')) {
        console.error('❌ Use --set CHAVE=valor');
        process.exit(1);
    }
    const splitIndex = entry.indexOf('=');
    const key = entry.slice(0, splitIndex).trim();
    const value = entry.slice(splitIndex + 1);
    if (!key) {
        console.error('❌ Chave inválida para --set');
        process.exit(1);
    }
    target[key] = value;
}
