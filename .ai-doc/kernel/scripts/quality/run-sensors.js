import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const aiDocRoot = path.resolve(__dirname, '../../..');
const matrixPath = path.join(aiDocRoot, 'data/quality/sensors-matrix.json');
const lastSensorsPath = path.join(aiDocRoot, 'data/quality/last-sensors.json');
const SUPPORTED_SCHEMAS = ['2.0.0', '2.1.0'];

function loadMatrix() {
    if (!fs.existsSync(matrixPath)) {
        throw new Error(`Sensors matrix not found at ${matrixPath}`);
    }

    const content = fs.readFileSync(matrixPath, 'utf-8');
    const matrix = JSON.parse(content);

    if (!matrix.schema_version) {
        console.warn('⚠️ Matriz sem schema_version. Assumindo formato leg legado.');
        return matrix;
    }

    if (!SUPPORTED_SCHEMAS.includes(matrix.schema_version)) {
        throw new Error(
            `schema_version ${matrix.schema_version} não suportado. Esperado: ${SUPPORTED_SCHEMAS.join(
                ', '
            )}`
        );
    }

    return matrix;
}

function parseArgs() {
    const args = process.argv.slice(2);
    const options = {
        slug: null,
        record: true,
        bundle: null,
        run: false,
        fromGit: false,
        clickupTask: null,
        attachments: null,
    };

    args.forEach((arg) => {
        if (arg === '--no-record') {
            options.record = false;
            return;
        }
        if (arg === '--run') {
            options.run = true;
            return;
        }
        if (arg === '--from-git') {
            options.fromGit = true;
            return;
        }
        if (arg.startsWith('--type=')) {
            options.slug = arg.split('=')[1];
            return;
        }
        if (arg.startsWith('--bundle=')) {
            options.bundle = arg.split('=')[1];
            return;
        }
        if (arg.startsWith('--clickup-task=')) {
            options.clickupTask = arg.split('=')[1];
            return;
        }
        if (arg.startsWith('--attachments=')) {
            options.attachments = arg.split('=')[1];
            return;
        }
        if (!arg.startsWith('--') && !options.slug) {
            options.slug = arg;
        }
    });

    return options;
}

function renderSensorList(title, commands) {
    if (!commands || commands.length === 0) {
        return `- ${title}: (nenhum)\n`;
    }

    return [`- ${title}:`, ...commands.map((cmd) => `  • ${cmd}`)].join('\n') + '\n';
}

function ensureDir(filePath) {
    fs.mkdirSync(path.dirname(filePath), { recursive: true });
}

function recordLastSensors(payload) {
    try {
        ensureDir(lastSensorsPath);
        fs.writeFileSync(lastSensorsPath, JSON.stringify(payload, null, 2));
        console.log(`💾 Registro salvo em ${path.relative(process.cwd(), lastSensorsPath)}`);
    } catch (error) {
        console.warn(`⚠️ Não foi possível salvar registro dos sensores: ${error.message}`);
    }
}

function listTypes(matrix) {
    console.log('📋 Tipos disponíveis (use um slug como argumento ou --type=slug):\n');
    matrix.types.forEach(({ slug: typeSlug, label, description }) => {
        console.log(`- ${typeSlug} → ${label}${description ? ` — ${description}` : ''}`);
    });
}

function listBundles(matrix) {
    if (!Array.isArray(matrix.bundles) || !matrix.bundles.length) {
        return;
    }
    console.log('\n📦 Bundles disponíveis:\n');
    matrix.bundles.forEach((bundle) => {
        console.log(
            `- ${bundle.slug} → ${bundle.label}${bundle.description ? ` — ${bundle.description}` : ''}`
        );
    });
}

function globToRegex(pattern) {
    const escaped = pattern
        .replace(/[.+^${}()|[\]\\]/g, '\\$&')
        .replace(/\*\*/g, '###DOUBLESTAR###')
        .replace(/\*/g, '[^/]*')
        .replace(/###DOUBLESTAR###/g, '.*');
    return new RegExp(`^${escaped}$`);
}

function matchGlobs(file, globs = []) {
    return globs.some((pattern) => globToRegex(pattern).test(file));
}

function matchKeywords(input, keywords = []) {
    const normalized = input.toLowerCase();
    return keywords.some((keyword) => normalized.includes(keyword.toLowerCase()));
}

function normalizeTriggers(type) {
    if (!type.autoTriggers) {
        return { globs: [], keywords: [], gitScopes: [], watchers: [] };
    }

    // v1 usava array, v2 usa objeto
    if (Array.isArray(type.autoTriggers)) {
        const allGlobs = [];
        const allKeywords = [];
        type.autoTriggers.forEach((trigger) => {
            allGlobs.push(...(trigger.globs || []));
            allKeywords.push(...(trigger.keywords || []));
        });
        return { globs: allGlobs, keywords: allKeywords, gitScopes: [], watchers: [] };
    }

    return {
        globs: type.autoTriggers.globs || [],
        keywords: type.autoTriggers.keywords || [],
        gitScopes: type.autoTriggers.gitScopes || [],
        watchers: type.autoTriggers.watchers || [],
    };
}

function detectTypesFromGit(matrix) {
    const result = spawnSync('git', ['diff', '--name-only', 'HEAD'], {
        encoding: 'utf-8',
        cwd: aiDocRoot,
    });

    if (result.status !== 0) {
        console.warn('⚠️ Não foi possível detectar arquivos alterados via git. Utilize --type ou --bundle manualmente.');
        return [];
    }

    const files = result.stdout
        .split('\n')
        .map((line) => line.trim())
        .filter(Boolean);

    if (!files.length) {
        console.warn('⚠️ Nenhum arquivo alterado detectado. Informe manualmente o tipo ou bundle.');
        return [];
    }

    const matched = [];
    matrix.types.forEach((type) => {
        const triggers = normalizeTriggers(type);
        const hasMatch = files.some(
            (file) =>
                matchGlobs(file, triggers.globs) ||
                matchGlobs(file, triggers.gitScopes) ||
                matchKeywords(file, triggers.keywords)
        );
        if (hasMatch) {
            matched.push(type.slug);
        }
    });

    return matched;
}

function resolveBundle(matrix, bundleSlug) {
    const bundle = (matrix.bundles || []).find(({ slug }) => slug === bundleSlug);
    if (!bundle) {
        throw new Error(`Bundle "${bundleSlug}" não encontrado.`);
    }
    return bundle;
}

function resolveTypes(matrix, slugs = []) {
    const types = slugs
        .map((slug) => matrix.types.find((type) => type.slug === slug))
        .filter(Boolean);
    if (!types.length) {
        throw new Error('Nenhum tipo válido encontrado para os parâmetros fornecidos.');
    }
    return types;
}

function formatMetadata(label, values) {
    if (!values || !values.length) {
        return `${label}: _não definido_`;
    }
    return `${label}: ${values.join(', ')}`;
}

function renderSummary(targets, bundle) {
    if (bundle) {
        console.log(`\n📦 Bundle selecionado: ${bundle.label} (${bundle.slug})`);
        if (bundle.description) {
            console.log(`   ↳ ${bundle.description}`);
        }
        if (bundle.sensors?.length) {
            console.log(renderSensorList('Bundle sensors', bundle.sensors));
        }
    }
    targets.forEach((target) => {
        console.log(`\n🧪 Sensores para "${target.label}" (${target.slug})`);
        if (target.description) {
            console.log(`   ↳ ${target.description}`);
        }
        console.log(formatMetadata('Escopos', target.scopes));
        console.log(formatMetadata('Módulos', target.modules));
        console.log(formatMetadata('CI Pipelines', target.ciPipelines));
        if (target.telemetry?.reports?.length) {
            console.log(formatMetadata('Telemetria', target.telemetry.reports));
        }
        console.log(renderSensorList('Obrigatórios', target.required));
        console.log(renderSensorList('Recomendados', target.recommended));
        if (target.notes) {
            console.log(`📝 Notas: ${target.notes}`);
        }
    });
}

function normalizeCommand(command) {
    if (!command) {
        return null;
    }
    const trimmed = command.trim();
    if (!trimmed) {
        return null;
    }
    if (trimmed.startsWith('ai:')) {
        return `npm run ${trimmed}`;
    }
    return trimmed;
}

function runCommand(command) {
    const normalized = normalizeCommand(command);
    if (!normalized) {
        return;
    }
    console.log(`\n▶️ Executando: ${normalized}`);
    const result = spawnSync(normalized, {
        stdio: 'inherit',
        shell: true,
        cwd: aiDocRoot,
    });
    if (result.status !== 0) {
        throw new Error(`Comando "${normalized}" falhou (status ${result.status}).`);
    }
}

function combineCommands(targets, bundle, matrix) {
    const commands = new Set();
    const bundleLookup = new Map(
        (matrix.bundles || []).map((item) => [item.slug, item])
    );

    targets.forEach((target) => {
        (target.required || []).forEach((cmd) => commands.add(cmd));
        if (!bundle && target.defaultBundle && bundleLookup.has(target.defaultBundle)) {
            (bundleLookup.get(target.defaultBundle).sensors || []).forEach((cmd) => commands.add(cmd));
        }
    });

    if (bundle) {
        (bundle.sensors || []).forEach((cmd) => commands.add(cmd));
    }

    return Array.from(commands);
}

function deriveBundle(matrix, explicitBundleSlug, targets) {
    if (explicitBundleSlug) {
        return resolveBundle(matrix, explicitBundleSlug);
    }

    const defaultBundles = targets
        .map((target) => target.defaultBundle)
        .filter(Boolean);

    if (!defaultBundles.length) {
        return null;
    }

    const unique = Array.from(new Set(defaultBundles));
    if (unique.length > 1) {
        console.warn(
            `⚠️ Tipos com bundles padrão diferentes (${unique.join(
                ', '
            )}). Selecione manualmente via --bundle.`
        );
        return null;
    }

    console.log(`ℹ️ Aplicando bundle padrão "${unique[0]}" baseado nos tipos selecionados.`);
    return resolveBundle(matrix, unique[0]);
}

function publishChecklist(taskId, attachments = null) {
    const args = [`--task=${taskId}`];
    if (attachments) {
        args.push(`--attachments=${attachments}`);
    }

    const scriptPath = path.join(
        aiDocRoot,
        'kernel',
        'scripts',
        'quality',
        'publish-clickup-checklist.mjs'
    );
    const result = spawnSync('node', [scriptPath, ...args], {
        stdio: 'inherit',
        cwd: aiDocRoot,
    });
    if (result.status !== 0) {
        console.warn('⚠️ Falha ao publicar checklist no ClickUp.');
    }
}

function main() {
    const matrix = loadMatrix();
    const {
        slug,
        record,
        bundle: bundleSlug,
        run,
        fromGit,
        clickupTask,
        attachments,
    } = parseArgs();

    if (!slug && !bundleSlug && !fromGit) {
        listTypes(matrix);
        listBundles(matrix);
        console.log('\nExemplos:\n- npm run ai:sensors -- docs_task\n- npm run ai:sensors --from-git --run\n- npm run ai:sensors --bundle=release_bundle --run');
        process.exit(0);
    }

    let typeSlugs = [];

    if (bundleSlug) {
        const bundle = resolveBundle(matrix, bundleSlug);
        typeSlugs = [...typeSlugs, ...(bundle.types || [])];
    }

    if (slug) {
        typeSlugs.push(slug);
    }

    if (!typeSlugs.length && fromGit) {
        typeSlugs = detectTypesFromGit(matrix);
    }

    if (!typeSlugs.length) {
        console.error('❌ Nenhum tipo de sensor identificado. Use --type, --bundle ou --from-git.');
        process.exit(1);
    }

    typeSlugs = Array.from(new Set(typeSlugs));
    const targets = resolveTypes(matrix, typeSlugs);
    const bundle = deriveBundle(matrix, bundleSlug, targets);

    renderSummary(targets, bundle);

    const runCommands = run ? combineCommands(targets, bundle, matrix) : [];

    if (run && !runCommands.length) {
        console.warn('⚠️ Nenhum comando encontrado para executar.');
    }

    if (run && runCommands.length) {
        try {
            runCommands.forEach(runCommand);
        } catch (error) {
            console.error(`❌ Erro durante execução dos sensores: ${error.message}`);
            process.exit(1);
        }
    }

    if (record) {
        recordLastSensors({
            generated_at: new Date().toISOString(),
            schema_version: matrix.schema_version,
            bundle: bundle
                ? {
                    slug: bundle.slug,
                    label: bundle.label,
                    description: bundle.description || '',
                    sensors: bundle.sensors || [],
                    autoRun: !!bundle.autoRun,
                    types: bundle.types || [],
                }
                : null,
            types: targets.map((target) => ({
                slug: target.slug,
                label: target.label,
                description: target.description || '',
                scopes: target.scopes || [],
                modules: target.modules || [],
                ciPipelines: target.ciPipelines || [],
                telemetryReports: target.telemetry?.reports || [],
                required: target.required || [],
                recommended: target.recommended || [],
                defaultBundle: target.defaultBundle || null,
                autoTriggers: normalizeTriggers(target),
            })),
            executed: runCommands,
            source: fromGit ? 'git' : 'manual',
        });
        if (clickupTask) {
            publishChecklist(clickupTask, attachments);
        }
    }

    if (!run) {
        console.log('👉 Use --run para executar automaticamente os sensores listados.');
    }

    console.log('👉 Registre cada execução na task ativa (com timestamp + saída) e anexe os relatórios gerados.');
}

try {
    main();
} catch (error) {
    console.error(`❌ Erro ao carregar sensores: ${error.message}`);
    process.exit(1);
}
