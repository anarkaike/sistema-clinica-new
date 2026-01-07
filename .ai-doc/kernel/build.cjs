const fs = require('fs');
const path = require('path');

// Configuration
const ROOT_DIR = path.resolve(__dirname, '../../');
const AI_DOC_DIR = path.join(ROOT_DIR, '.ai-doc');
const MANIFEST_PATH = path.join(AI_DOC_DIR, 'ai-package.json');
const OUTPUT_FILE = path.join(AI_DOC_DIR, 'ai-instructions.md');
const TEMPLATE_CACHE_DIR = path.join(AI_DOC_DIR, 'data', 'cache');
const TEMPLATE_CACHE_FILE = path.join(TEMPLATE_CACHE_DIR, 'templates-index.json');

console.log('🏗️  Building AI Kernel Instructions v4.2...');

// Read Manifest
if (!fs.existsSync(MANIFEST_PATH)) {
    console.error('❌ Manifest not found:', MANIFEST_PATH);
    process.exit(1);
}
const manifest = require(MANIFEST_PATH);

let catalog = [];
const templateCatalog = {
    global: {},
    scopes: {}
};
const moduleData = {};

function ensureDirExists(targetDir) {
    if (!fs.existsSync(targetDir)) {
        fs.mkdirSync(targetDir, { recursive: true });
    }
}

function walkDirectoryRecursive(baseDir, visitor, relativePrefix = "") {
    const entries = fs.readdirSync(baseDir, { withFileTypes: true });
    for (const entry of entries) {
        if (entry.name === 'node_modules' || entry.name === '.git') continue;
        const absolutePath = path.join(baseDir, entry.name);
        const relativePath = path.join(relativePrefix, entry.name);
        if (entry.isDirectory()) {
            walkDirectoryRecursive(absolutePath, visitor, relativePath);
        } else if (entry.isFile()) {
            visitor(absolutePath, relativePath);
        }
    }
}

function collectToolFiles(modDir) {
    const collected = [];
    walkDirectoryRecursive(modDir, (absolutePath, relativePath) => {
        const basename = path.basename(relativePath);
        if (basename.startsWith('tool--') && basename.endsWith('.md')) {
            collected.push(relativePath.replace(/\\/g, '/'));
        }
    });
    return collected.sort();
}

function parseTemplateFilename(fileName) {
    const match = fileName.match(/^tmp--([a-z0-9-]+)--(.+)\.md$/i);
    if (!match) return null;
    return {
        scope: match[1].toLowerCase(),
        name: match[2].toLowerCase()
    };
}

function registerTemplate(scope, name, relativePath) {
    if (scope === 'global') {
        templateCatalog.global[name] = relativePath;
        return;
    }
    if (!templateCatalog.scopes[scope]) {
        templateCatalog.scopes[scope] = {};
    }
    templateCatalog.scopes[scope][name] = relativePath;
}

function collectTemplatesFromDir(dirPath) {
    if (!fs.existsSync(dirPath)) return;
    walkDirectoryRecursive(dirPath, (absolutePath, relativePath) => {
        const fileName = path.basename(relativePath);
        if (!fileName.startsWith('tmp--') || !fileName.endsWith('.md')) return;
        const parsed = parseTemplateFilename(fileName);
        if (!parsed) return;
        const rel = path.relative(ROOT_DIR, absolutePath).replace(/\\/g, '/');
        registerTemplate(parsed.scope, parsed.name, rel);
    });
}

function buildTemplateCache() {
    const globalTemplatesDir = path.join(AI_DOC_DIR, 'ai-modules', '___templates', 'assets');
    collectTemplatesFromDir(globalTemplatesDir);

    for (const modName of manifest.modules) {
        const modDir = path.join(AI_DOC_DIR, 'ai-modules', modName);
        const templatesDir = path.join(modDir, 'templates');
        if (fs.existsSync(templatesDir)) {
            collectTemplatesFromDir(templatesDir);
        }
    }

    const resolved = {};
    resolved.global = { ...templateCatalog.global };
    for (const [scope, scopedTemplates] of Object.entries(templateCatalog.scopes)) {
        resolved[scope] = { ...templateCatalog.global, ...scopedTemplates };
    }

    ensureDirExists(TEMPLATE_CACHE_DIR);
    const payload = {
        generated_at: new Date().toISOString(),
        global: templateCatalog.global,
        scopes: templateCatalog.scopes,
        resolved
    };
    fs.writeFileSync(TEMPLATE_CACHE_FILE, JSON.stringify(payload, null, 2));
    console.log(`   🗂️ Template cache saved: ${TEMPLATE_CACHE_FILE}`);
}

function extractTitle(content) {
    const match = content.match(/^# (.*)$/m);
    return match ? match[1] : 'Sem Título';
}

function extractDescription(content) {
    const lines = content.split('\n');
    let titleFound = false;
    for (const line of lines) {
        if (line.startsWith('# ')) {
            titleFound = true;
            continue;
        }
        if (titleFound && line.trim().length > 0 && !line.startsWith('#')) {
            return line.trim();
        }
    }
    return 'Sem descrição.';
}

function extractSnippet(content) {
    const lines = content.split('\n');
    let titleFound = false;
    const paragraphs = [];
    let buffer = [];

    const flush = () => {
        if (buffer.length) {
            paragraphs.push(buffer.join(' ').trim());
            buffer.length = 0;
        }
    };

    for (const line of lines) {
        if (line.startsWith('# ')) {
            if (titleFound) break;
            titleFound = true;
            continue;
        }
        if (!titleFound) continue;
        if (!line.trim()) {
            flush();
            continue;
        }
        if (line.trim().startsWith('#')) {
            flush();
            break;
        }
        buffer.push(line.trim());
    }
    flush();

    const snippet = paragraphs.find(Boolean) || '';
    if (!snippet) {
        return content.split('\n').slice(0, 3).join(' ').trim();
    }
    return snippet.length > 380 ? `${snippet.slice(0, 377)}...` : snippet;
}

function toRelativeInstructionPath(absPath) {
    return path.relative(ROOT_DIR, absPath).replace(/\\/g, '/');
}

function processModule(modName, { forceDescription } = {}) {
    const modDir = path.join(AI_DOC_DIR, 'ai-modules', modName);
    const instructionPath = path.join(modDir, 'instruction.md');
    const headerPath = path.join(modDir, 'header.md');

    let content = '';
    let sourcePath = instructionPath;
    if (fs.existsSync(instructionPath)) {
        content = fs.readFileSync(instructionPath, 'utf8');
    } else if (fs.existsSync(headerPath)) {
        content = fs.readFileSync(headerPath, 'utf8');
        sourcePath = headerPath;
    } else {
        return;
    }

    const title = extractTitle(content);
    const description = forceDescription || extractDescription(content);
    const snippet = extractSnippet(content);
    const toolsRelative = collectToolFiles(modDir).slice(0, 5).map((relativePath) =>
        path
            .join('.ai-doc/ai-modules', modName, relativePath)
            .replace(/\\/g, '/')
    );

    moduleData[modName] = {
        title,
        description,
        snippet,
        instructionPath: toRelativeInstructionPath(sourcePath),
        tools: toolsRelative
    };

    catalog.push({
        module: modName,
        title,
        description,
        path: moduleData[modName].instructionPath
    });
}

const CRITICAL_MODULES = ['___identity', '___core', '___responses', '___tasks', '___analysis'];
const MODULE_EMOJI = {
    '___identity': '🆔',
    '___core': '☢️',
    '___responses': '💬',
    '___tasks': '📝',
    '___analysis': '🔬'
};

function renderVitalProtocols() {
    return [
        '- **Bootloader** → Leia `.ai-doc/ai-package.json`, valide `ai-modules` ativos e execute `node .ai-doc/kernel/boot.cjs` quando detectar inconsistências.',
        '- **Identidade & Presence** → Rode `npm run ai:list-ids` antes de assumir persona e mantenha `data/identity` sincronizado via `persona-manager.js`.',
        '- **Formato de Resposta** → Toda saída deve ser montada com `node .ai-doc/kernel/scripts/responses/format.cjs` (wrapper obrigatórios em construção).',
        '- **Tasks & Contexto** → Use `.ai-doc/data/tasks/` como SSoT, valide com `npm run ai:lint` e sincronize com ClickUp via `ai:sensors`.',
        '- **Telemetria & Health** → Gere `ai:dashboard`, `ai:docs:health` e publique insights para manter o kernel auditável.'
    ].join('\n');
}

function renderEssentialSections() {
    const sections = [];
    CRITICAL_MODULES.forEach((moduleName) => {
        const data = moduleData[moduleName];
        if (!data) return;
        const emoji = MODULE_EMOJI[moduleName] || '🧱';
        const toolList = data.tools.length
            ? data.tools.map((tool) => `[${path.basename(tool)}](${tool})`).join(', ')
            : '_Sem ferramentas registradas._';
        sections.push(
            `### ${emoji} ${data.title}\n${data.snippet}\n\n- 📘 Referência direta: [${data.instructionPath}](${data.instructionPath})\n- 🧰 Ferramentas-chave: ${toolList}`
        );
    });
    if (!sections.length) {
        sections.push('_Nenhum módulo essencial encontrado no manifest atual._');
    }
    return sections.join('\n\n');
}

function buildCatalogTable() {
    if (!catalog.length) return '';
    let rows = "## 🧰 Catálogo de Ferramentas & Módulos (System Capabilities)\n\n";
    rows += "| Módulo | Capacidade (Título) | Descrição |\n";
    rows += "| :--- | :--- | :--- |\n";
    catalog.forEach((item) => {
        rows += `| \`${item.module}\` | **${item.title}** | ${item.description} |\n`;
    });
    rows += "\n---\n";
    return rows;
}

function buildReferenceTable() {
    const order = [
        ...manifest.modules,
        ...manifest.ide_integrations
    ].filter((modName) => moduleData[modName]);

    if (!order.length) return '_Nenhum módulo referenciado._';

    let table = "| Módulo | Descrição | Instrução |\n";
    table += "| :--- | :--- | :--- |\n";
    order.forEach((modName) => {
        const data = moduleData[modName];
        table += `| \`${modName}\` | ${data.description} | [${data.instructionPath}](${data.instructionPath}) |\n`;
    });
    return table;
}

function assembleDocument(systemHeader) {
    const overview = [
        systemHeader.trim(),
        '> Este documento mantém apenas os protocolos vitais do Kernel. Todos os detalhes estão disponíveis nos módulos referenciados abaixo.',
        '## 🧭 Índice Rápido',
        '- [Protocolos Vitais](#-protocolos-vitais)\n- [Blocos Essenciais](#-blocos-essenciais)\n- [Catálogo do Sistema](#-catálogo-de-ferramentas--módulos-system-capabilities)\n- [Referências por Módulo](#-referências-por-módulo)\n- [Workflows & Tools](#-workflows--tools)',
        '## 🚨 Protocolos Vitais',
        renderVitalProtocols(),
        '## 🧱 Blocos Essenciais',
        renderEssentialSections(),
        buildCatalogTable(),
        '## 🔗 Referências por Módulo',
        buildReferenceTable(),
        '## 🔧 Workflows & Tools',
        '<!-- DYNAMIC_WORKFLOWS -->'
    ].filter(Boolean);

    return overview.join('\n\n').trim() + '\n';
}

function processAllModules() {
    console.log(`📦 Processing ${manifest.modules.length} modules...`);
    manifest.modules.forEach((modName) => processModule(modName));

    console.log('🔌 Processing IDE Integrations...');
    manifest.ide_integrations.forEach((modName) => {
        processModule(modName, { forceDescription: 'Integração de IDE / Ambiente.' });
    });
}

function getSystemHeader() {
    const headerPath = path.join(AI_DOC_DIR, 'ai-modules', '___core', 'header.md');
    if (fs.existsSync(headerPath)) {
        return fs.readFileSync(headerPath, 'utf8');
    }
    return '# 🤖 AI Kernel\n';
}

processAllModules();
buildTemplateCache();

const finalDocument = assembleDocument(getSystemHeader());
const footer = `\n---\n*Generated by AI Kernel Compiler v4.2 at ${new Date().toISOString()}*`;
const finalContent = `${finalDocument}${footer}`;

fs.writeFileSync(OUTPUT_FILE, finalContent);
console.log(`✅ AI instructions updated → ${OUTPUT_FILE}`);
