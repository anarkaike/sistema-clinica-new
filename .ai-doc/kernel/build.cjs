const fs = require('fs');
const path = require('path');
const { getResponseContext } = require('./scripts/lib/response-context.cjs');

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

// Pre-load Response Partials (Header/Footer)
let responseHeader = "";
let responseFooter = "";

const responseModDir = path.join(AI_DOC_DIR, 'ai-modules', '___responses');
const partialHeaderPath = path.join(responseModDir, '_partial-header.md');
const partialFooterPath = path.join(responseModDir, '_partial-footer.md');

if (fs.existsSync(partialHeaderPath)) {
    responseHeader = fs.readFileSync(partialHeaderPath, 'utf8');
    console.log('   🎨 Loaded Partial: Response Header');
}
if (fs.existsSync(partialFooterPath)) {
    responseFooter = fs.readFileSync(partialFooterPath, 'utf8');
    console.log('   🎨 Loaded Partial: Response Footer');
}

let compiledContent = "";
let catalog = [];
const templateCatalog = {
    global: {},
    scopes: {}
};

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

// Helper to append content with Variable Replacement
function append(content, sourceName) {
    if (!content) return;

    // Apply Replacements
    let processedContent = content;
    if (responseHeader) processedContent = processedContent.replace(/\{\{RESPONSE_HEADER\}\}/g, responseHeader);

    // Footer Replacement with Dynamic Template Name
    if (responseFooter) {
        let currentFooter = responseFooter;

        // Extract Template Name if applicable
        let templateName = "System";

        // templates/tpl--*.md
        const tplMatch = sourceName.match(/templates\/tpl--([a-z0-9-]+)\.md/i);
        if (tplMatch && tplMatch[1]) {
            templateName = tplMatch[1]
                .split('-')
                .map(part => part.charAt(0).toUpperCase() + part.slice(1))
                .join(' ');
        }

        currentFooter = currentFooter.replace(/\{\{TEMPLATE_NAME\}\}/g, templateName);

        const context = getResponseContext({ rootDir: ROOT_DIR });
        Object.entries(context).forEach(([key, value]) => {
            const placeholder = new RegExp(`\\{\\{${key}\\}\\}`, 'g');
            currentFooter = currentFooter.replace(placeholder, value);
        });

        processedContent = processedContent.replace(/\{\{RESPONSE_FOOTER\}\}/g, currentFooter);
    }

    compiledContent += `\n<!-- MODULE: ${sourceName} -->\n`;
    compiledContent += processedContent + "\n";
    compiledContent += `<!-- END MODULE: ${sourceName} -->\n\n`;
}

// Helper to extract title from markdown
function extractTitle(content) {
    const match = content.match(/^# (.*)$/m);
    return match ? match[1] : 'Sem Título';
}

// Helper to extract description (first paragraph after title)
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

// 1. Process Modules & Build Catalog
console.log(`📦 Processing ${manifest.modules.length} modules...`);

let systemHeader = "";

for (const modName of manifest.modules) {
    const modDir = path.join(AI_DOC_DIR, 'ai-modules', modName);
    const instructionPath = path.join(modDir, 'instruction.md');
    const headerPath = path.join(modDir, 'header.md'); // Check for header first (Core)

    let contentToAnalyze = "";

    // Special Handling for Core Header
    if (modName === '___core') {
        if (fs.existsSync(headerPath)) {
            console.log(`   found Core Header at: ${headerPath}`);
            systemHeader = fs.readFileSync(headerPath, 'utf8');
        } else {
            console.log(`   ⚠️ Core Header NOT found at: ${headerPath}`);
        }
    }

    // Process main instruction if it exists
    if (fs.existsSync(instructionPath)) {
        contentToAnalyze = fs.readFileSync(instructionPath, 'utf8');
        append(contentToAnalyze, modName);
    } else if (modName !== '___core' && fs.existsSync(headerPath)) {
        // If it's not core, but has a header.md (unlikely pattern but safe fallback)
        contentToAnalyze = fs.readFileSync(headerPath, 'utf8');
        append(contentToAnalyze, `${modName} (Header)`);
    }


    // Process additional instructions/tools
    try {
        const subInstructionPaths = collectToolFiles(modDir);

        for (const relativePath of subInstructionPaths) {
            const absolutePath = path.join(modDir, relativePath);
            if (!fs.existsSync(absolutePath)) continue;
            console.log(`   📄 Loaded sub-instruction: ${relativePath}`);
            const subContent = fs.readFileSync(absolutePath, 'utf8');
            append(subContent, `${modName}/${relativePath}`);
        }
    } catch (err) {
        console.error(`   ⚠️ Error scanning for sub-instructions in ${modName}:`, err.message);
    }

    // Add to Catalog
    if (contentToAnalyze) {
        catalog.push({
            module: modName,
            title: extractTitle(contentToAnalyze),
            description: extractDescription(contentToAnalyze),
            path: `.ai-doc/ai-modules/${modName}/instruction.md` // Logic path reference
        });
    }

    // Dynamic Generator
    const generatorPath = path.join(modDir, 'generator.js');
    if (fs.existsSync(generatorPath)) {
        try {
            console.log(`   ⚙️  Running generator: ${modName}`);
            const generator = require(generatorPath);
            if (typeof generator.generate === 'function') {
                const dynamicContent = generator.generate({ rootDir: ROOT_DIR, manifest });
                if (dynamicContent) {
                    append(dynamicContent, `${modName} (Dynamic)`);
                }
            }
        } catch (e) {
            console.error(`   ⚠️  Error running generator for ${modName}:`, e.message);
        }
    }
}

// Generate template cache after scanning modules
buildTemplateCache();

// 2. Process IDE Integrations
console.log(`🔌 Processing IDE Integrations...`);
for (const ideMod of manifest.ide_integrations) {
    const modDir = path.join(AI_DOC_DIR, 'ai-modules', ideMod);
    const instructionPath = path.join(modDir, 'instruction.md');

    if (fs.existsSync(instructionPath)) {
        const content = fs.readFileSync(instructionPath, 'utf8');
        append(content, ideMod);
        // Add to catalog as Environment
        catalog.push({
            module: ideMod,
            title: extractTitle(content),
            description: "Integração de IDE / Ambiente.",
            path: `.ai-doc/ai-modules/${ideMod}/instruction.md`
        });
    }
}

// 3. Generate Catalog Table
let catalogTable = "## 🧰 Catálogo de Ferramentas & Módulos (System Capabilities)\n\n";
catalogTable += "| Módulo | Capacidade (Título) | Descrição |\n";
catalogTable += "| :--- | :--- | :--- |\n";

catalog.forEach(item => {
    catalogTable += `| \`${item.module}\` | **${item.title}** | ${item.description} |\n`;
});
catalogTable += "\n---\n\n";

// 4. Final Assembly
// We insert the Catalog right after the header (which is usually the first item in compiledContent if Core is first)
// However, since we just appended everything to compiledContent, let's prepend the catalog to the body,
// BUT we want the Core Header (if present) to stay at the absolute top.
// Strategy: The Catalog is now part of the build. We will inject it at the very top of the generated file (after the System Header if we had one separate, but Core Header is part of modules).
// Let's put it at the very top.

const finalContent = (systemHeader ? systemHeader + "\n\n" : "") + catalogTable + compiledContent;
console.log('DEBUG: systemHeader length:', systemHeader.length);
console.log('DEBUG: finalContent starts with:', finalContent.substring(0, 50));

const footer = `\n---\n*Generated by AI Kernel Compiler v4.2 at ${new Date().toISOString()}*`;

fs.writeFileSync(OUTPUT_FILE, finalContent + footer);
console.log(`✅ Build Complete! Output: ${OUTPUT_FILE}`);

// 5. Propagate to Satellite Files (IDE Rules)
console.log(`📡 Propagating to Satellite Files...`);

// Cursor (.cursorrules)
if (manifest.ide_integrations.includes('___cursor')) {
    const cursorPath = path.join(ROOT_DIR, '.cursorrules');
    fs.writeFileSync(cursorPath, finalContent + footer);
    console.log(`   ✨ Updated: .cursorrules`);
}

// Windsurf (.windsurfrules)
if (manifest.ide_integrations.includes('___windsurf')) {
    const windsurfPath = path.join(ROOT_DIR, '.windsurfrules');
    fs.writeFileSync(windsurfPath, finalContent + footer);
    console.log(`   ✨ Updated: .windsurfrules`);
}

// Copilot (.github/copilot-instructions.md)
if (manifest.ide_integrations.includes('___copilot')) {
    const copilotDir = path.join(ROOT_DIR, '.github');
    if (!fs.existsSync(copilotDir)) fs.mkdirSync(copilotDir, { recursive: true });

    const copilotPath = path.join(copilotDir, 'copilot-instructions.md');
    fs.writeFileSync(copilotPath, finalContent + footer);
    console.log(`   ✨ Updated: .github/copilot-instructions.md`);
}
