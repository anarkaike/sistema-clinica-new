#!/usr/bin/env node
/**
 * Monta respostas no padrão oficial (header + template + footer).
 * Uso:
 *    node .ai-doc/kernel/scripts/responses/format.cjs --template default \
 *         --data path/to/data.json --out /tmp/resposta.md --set SUMMARY_GOAL="..."
 */

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');
const { generateAutoConsciousness } = require('./auto-consciousness.cjs');

const rootDir = path.resolve(__dirname, '../../../..');
const manifest = require(path.join(rootDir, '.ai-doc/ai-package.json'));
const responsesDir = path.join(rootDir, '.ai-doc/ai-modules/___responses');
const templatesDir = path.join(responsesDir, 'templates');

const templateMap = {
    default: 'tpl--default.md',
    minimal: 'tpl--minimal.md',
    bugfix: 'tpl--bugfix.md',
    proposal: 'tpl--proposal.md'
};

const CONTEXT_GRAPH_FILE = path.join(rootDir, '.ai-doc/data/context/context-graph.json');
const SENSORS_MATRIX_FILE = path.join(rootDir, '.ai-doc/data/quality/sensors-matrix.json');
const PERSONA_PANEL_FILE = path.join(rootDir, '.ai-doc/data/identity/last-persona-panel.md');
const AUTO_MODE_STATE_FILE = path.join(rootDir, '.ai-doc/data/live-state/auto-mode.json');
let cachedSensorsMatrix = null;

const options = parseArgs(process.argv.slice(2));

if (options.ensureContextSync) {
    try {
        execSync('npm run ai:list-ids', { stdio: 'inherit' });
        execSync('npm run ai:context:sync', { stdio: 'inherit' });
    } catch (err) {
        console.warn('⚠️ Falha ao atualizar personas/contexto antes do formatter:', err.message);
    }
}
const templateKey = options.template.toLowerCase();

if (!templateMap[templateKey]) {
    console.error(`❌ Template desconhecido: ${options.template}. Opções: ${Object.keys(templateMap).join(', ')}`);
    process.exit(1);
}

function enrichWithPersonaPanel(payload) {
    if (payload.PERSONA_PANEL) {
        return payload;
    }

    try {
        if (!fs.existsSync(PERSONA_PANEL_FILE)) {
            payload.PERSONA_PANEL =
                '_Painel de personas indisponível. Rode `npm run ai:list-ids` ou `persona-manager.js` para atualizar._';
            return payload;
        }

        const content = fs.readFileSync(PERSONA_PANEL_FILE, 'utf-8').trim();
        payload.PERSONA_PANEL = content || '_Painel de personas em branco._';
        return payload;
    } catch (error) {
        payload.PERSONA_PANEL = `_Falha ao ler painel de personas (${error.message})._`;
        return payload;
    }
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

if (options.dryRun) {
    console.log('🧪 Formatter executado em modo dry-run (sem saída).');
} else if (options.outFile) {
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
        payload = ensureAutoConsciousness(payload);
    }

    payload = enrichWithSensors(payload);
    payload = enrichWithContext(payload);
    payload = enrichWithPersonaPanel(payload);
    payload = enrichWithAutoMode(payload);
    return applyDefaults(payload);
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

function applyDefaults(payload) {
    payload.STYLE_MOOD = payload.STYLE_MOOD || '😀/🚀';
    payload.STYLE_FORMAT = payload.STYLE_FORMAT || 'Markdown conciso';
    payload.STYLE_FALLBACK_FLAG = payload.STYLE_FALLBACK_FLAG || 'Não';
    payload.KERNEL_VERSION = payload.KERNEL_VERSION || manifest.system_version || 'v4.x';
    payload.PROJECT_HEALTH = payload.PROJECT_HEALTH || '_Indefinido_';
    payload.ENVIRONMENT = payload.ENVIRONMENT || process.env.NODE_ENV || 'local';
    payload.IDE_NAME = payload.IDE_NAME || process.env.IDE_NAME || 'Windsurf';
    payload.CONTEXT_SOURCES = payload.CONTEXT_SOURCES || '_Não registrado_';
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
        autoConsciousness: true,
        ensureContextSync: false,
        dryRun: false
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
        } else if (arg === '--ensure-context-sync') {
            opts.ensureContextSync = true;
        } else if (arg === '--dry-run') {
            opts.dryRun = true;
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

function enrichWithContext(payload) {
    if (payload.CONTEXT_BLOCK) {
        return payload;
    }

    try {
        if (!fs.existsSync(CONTEXT_GRAPH_FILE)) {
            payload.CONTEXT_BLOCK = '_Context graph indisponível._';
            return payload;
        }

        const rawGraph = JSON.parse(fs.readFileSync(CONTEXT_GRAPH_FILE, 'utf-8'));
        const nodes = new Map();
        (rawGraph.nodes ?? []).forEach((node) => nodes.set(node.id, node));

        const summarizeEdges = (edges, label) =>
            edges.slice(0, 5).map((edge) => {
                const fromNode = nodes.get(edge.from) || { title: edge.from };
                const toNode = nodes.get(edge.to) || { title: edge.to };
                const impact = edge.impact ? ` — ${edge.impact}` : '';
                return `- **${label}:** ${fromNode.title ?? fromNode.id} → ${toNode.title ?? toNode.id}${impact}`;
            });

        const impactEdges = (rawGraph.edges ?? []).filter(
            (edge) => edge.relation === 'alinha_com' || edge.relation === 'contribui_para'
        );
        const referenceEdges = (rawGraph.edges ?? []).filter((edge) => edge.relation === 'referencia');

        const lines = [...summarizeEdges(impactEdges, 'Impacto'), ...summarizeEdges(referenceEdges, 'Referência')];

        payload.CONTEXT_BLOCK = lines.length ? lines.join('\n') : '_Sem recomendações automáticas._';
        return payload;
    } catch (error) {
        payload.CONTEXT_BLOCK = `_Falha ao ler contexto (${error.message})._`;
        return payload;
    }
}

function enrichWithSensors(payload) {
    const alreadySet =
        payload.QUALITY_SENSORS_REQUIRED &&
        payload.QUALITY_SENSORS_OPTIONAL &&
        payload.QUALITY_DELIVERY_TYPE;

    const matrix = loadSensorsMatrix();
    const types = matrix.types || [];
    if (alreadySet || !types.length) {
        if (!types.length && !payload.QUALITY_SENSORS_REQUIRED) {
            payload.QUALITY_SENSORS_REQUIRED = '_Matriz de sensores indisponível._';
            payload.QUALITY_SENSORS_OPTIONAL = '_Matriz de sensores indisponível._';
            payload.QUALITY_DELIVERY_TYPE =
                payload.QUALITY_DELIVERY_TYPE || '_Tipo de entrega não identificado._';
            payload.QUALITY_SENSORS_NOTES = '_Sem notas._';
        }
        return payload;
    }

    const hint =
        (payload.QUALITY_DELIVERY_TYPE_SLUG ||
            payload.QUALITY_DELIVERY_TYPE ||
            payload.DELIVERY_TYPE ||
            payload.delivery_type ||
            '').toString().toLowerCase();

    const selected =
        types.find(
            (type) =>
                type.slug?.toLowerCase() === hint ||
                type.label?.toLowerCase() === hint
        ) || types[0];
    const bundles = matrix.bundles || [];

    payload.QUALITY_DELIVERY_TYPE = selected.label;
    payload.QUALITY_DELIVERY_TYPE_SLUG = selected.slug;
    payload.QUALITY_SENSORS_REQUIRED = formatSensors(selected.required);
    payload.QUALITY_SENSORS_OPTIONAL = formatSensors(selected.recommended);
    payload.QUALITY_SENSORS_NOTES = selected.notes || '_Sem notas._';
    payload.QUALITY_SENSORS_SCOPES = formatList(selected.scopes, '_Sem escopos definidos._');
    payload.QUALITY_SENSORS_MODULES = formatList(selected.modules, '_Sem módulos listados._');
    payload.QUALITY_SENSORS_CI = formatList(
        selected.ciPipelines,
        '_Sem pipelines especificados._',
        true
    );
    payload.QUALITY_SENSORS_TELEMETRY = formatList(
        selected.telemetry?.reports,
        '_Sem relatórios de telemetria._',
        true
    );

    const bundleHint = payload.QUALITY_SENSORS_BUNDLE_SLUG || selected.defaultBundle;
    const bundle =
        bundles.find((entry) => entry.slug === bundleHint) ||
        (selected.defaultBundle
            ? bundles.find((entry) => entry.slug === selected.defaultBundle)
            : null);

    if (bundle) {
        payload.QUALITY_SENSORS_BUNDLE = bundle.label;
        payload.QUALITY_SENSORS_BUNDLE_SLUG = bundle.slug;
        payload.QUALITY_SENSORS_BUNDLE_NOTES = bundle.description || '_Sem descrição._';
        payload.QUALITY_SENSORS_BUNDLE_SENSORS = formatSensors(bundle.sensors);
    } else {
        payload.QUALITY_SENSORS_BUNDLE = '_Nenhum bundle aplicado._';
        payload.QUALITY_SENSORS_BUNDLE_SLUG = '';
        payload.QUALITY_SENSORS_BUNDLE_NOTES = '_Sem descrição._';
        payload.QUALITY_SENSORS_BUNDLE_SENSORS = '_Nenhum sensor configurado._';
    }

    return payload;
}

function loadSensorsMatrix() {
    if (cachedSensorsMatrix) {
        return cachedSensorsMatrix;
    }

    if (!fs.existsSync(SENSORS_MATRIX_FILE)) {
        cachedSensorsMatrix = { types: [], bundles: [] };
        return cachedSensorsMatrix;
    }

    try {
        const parsed = JSON.parse(fs.readFileSync(SENSORS_MATRIX_FILE, 'utf-8'));
        cachedSensorsMatrix = {
            types: parsed.types || [],
            bundles: parsed.bundles || [],
        };
    } catch (error) {
        console.error(`⚠️ Falha ao ler matriz de sensores: ${error.message}`);
        cachedSensorsMatrix = { types: [], bundles: [] };
    }

    return cachedSensorsMatrix;
}

function formatSensors(list) {
    if (!Array.isArray(list) || !list.length) {
        return '_Nenhum sensor configurado._';
    }
    return list.map((item) => `\`${item}\``).join(', ');
}

function formatList(list, fallback, wrapAsCode = false) {
    if (!Array.isArray(list) || !list.length) {
        return fallback;
    }
    if (wrapAsCode) {
        return list.map((item) => `\`${item}\``).join(', ');
    }
    return list.join(', ');
}

function enrichWithAutoMode(payload) {
    const hasAllFields =
        payload.AUTO_MODE_STATUS &&
        payload.AUTO_MODE_SCOPE &&
        payload.AUTO_MODE_UNTIL &&
        payload.AUTO_MODE_SOURCE;

    if (hasAllFields) {
        return payload;
    }

    let state = null;
    try {
        if (fs.existsSync(AUTO_MODE_STATE_FILE)) {
            const raw = JSON.parse(fs.readFileSync(AUTO_MODE_STATE_FILE, 'utf-8'));
            state = raw;
        }
    } catch (error) {
        console.warn(`⚠️ Falha ao ler auto-mode: ${error.message}`);
    }

    const inactiveDefaults = {
        status: 'inactive',
        scope: 'Nenhuma execução prolongada em andamento.',
        until: null,
        source: 'chat'
    };

    const merged = state || inactiveDefaults;
    const isActive = merged.status?.toLowerCase() === 'active';

    payload.AUTO_MODE_STATUS = isActive ? 'Ativo ✅' : 'Inativo';
    payload.AUTO_MODE_SCOPE = merged.scope || inactiveDefaults.scope;
    payload.AUTO_MODE_UNTIL = formatAutoModeUntil(merged.until);
    payload.AUTO_MODE_SOURCE = merged.source || 'chat';

    return payload;
}

function formatAutoModeUntil(value) {
    if (!value) {
        return '—';
    }
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
        return value;
    }
    return `${date.toISOString()} (UTC)`;
}
