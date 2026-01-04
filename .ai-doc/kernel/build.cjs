const fs = require('fs');
const path = require('path');

// Configuration
const ROOT_DIR = path.resolve(__dirname, '../../');
const AI_DOC_DIR = path.join(ROOT_DIR, '.ai-doc');
const MANIFEST_PATH = path.join(AI_DOC_DIR, 'ai-package.json');
const OUTPUT_FILE = path.join(AI_DOC_DIR, 'ai-instructions.md');

console.log('🏗️  Building AI Kernel Instructions...');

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
        if (sourceName.includes('instruction--tpl-')) {
            // Extract "default" from "___responses/instruction--tpl-default.md"
            const match = sourceName.match(/instruction--tpl-([a-z]+)\.md/);
            if (match && match[1]) {
                templateName = match[1].charAt(0).toUpperCase() + match[1].slice(1); // Capitalize
            }
        }
        
        currentFooter = currentFooter.replace(/\{\{TEMPLATE_NAME\}\}/g, templateName);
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

for (const modName of manifest.modules) {
    const modDir = path.join(AI_DOC_DIR, 'ai-modules', modName);
    const instructionPath = path.join(modDir, 'instruction.md');
    const headerPath = path.join(modDir, 'header.md'); // Check for header first (Core)

    let contentToAnalyze = "";

    // Load content for catalog analysis
    if (fs.existsSync(headerPath)) {
         contentToAnalyze = fs.readFileSync(headerPath, 'utf8');
         append(contentToAnalyze, `${modName} (Header)`);
    } else if (fs.existsSync(instructionPath)) {
         contentToAnalyze = fs.readFileSync(instructionPath, 'utf8');
         append(contentToAnalyze, modName);
    }
    
    // Process additional instructions (instruction--*.md)
    try {
        const files = fs.readdirSync(modDir);
        const subInstructions = files.filter(f => f.startsWith('instruction--') && f.endsWith('.md')).sort();
        
        for (const subFile of subInstructions) {
            console.log(`   📄 Loaded sub-instruction: ${subFile}`);
            const subContent = fs.readFileSync(path.join(modDir, subFile), 'utf8');
            append(subContent, `${modName}/${subFile}`);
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

const finalContent = catalogTable + compiledContent;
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
