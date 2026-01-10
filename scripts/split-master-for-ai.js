#!/usr/bin/env node
/**
 * Split master translation file into manageable chunks for AI translation
 * Each chunk will be small enough for AI to process in one go
 */

const fs = require('node:fs');
const path = require('node:path');

const masterFile = path.resolve(__dirname, '../tmp/translations-master.json');
const outputDir = path.resolve(__dirname, '../tmp/translation-chunks');

function main() {
    console.log('✂️  [split] Dividindo arquivo mestre em chunks...\n');

    const masterData = JSON.parse(fs.readFileSync(masterFile, 'utf8'));

    // Create output directory
    if (!fs.existsSync(outputDir)) {
        fs.mkdirSync(outputDir, { recursive: true });
    }

    // Process each language separately
    for (const [locale, langData] of Object.entries(masterData.languages)) {
        console.log(`📦 Processando ${locale} (${langData.name})...`);

        const localeDir = path.join(outputDir, locale);
        if (!fs.existsSync(localeDir)) {
            fs.mkdirSync(localeDir, { recursive: true });
        }

        // Get only keys that need translation
        const keysToTranslate = Object.entries(langData.translations)
            .filter(([_, data]) => data.needsTranslation)
            .map(([key, data]) => ({ key, source: data.source }));

        if (keysToTranslate.length === 0) {
            console.log(`  ✓ Nenhuma tradução necessária\n`);
            continue;
        }

        // Split into chunks of 50 keys each
        const chunkSize = 50;
        const chunks = [];

        for (let i = 0; i < keysToTranslate.length; i += chunkSize) {
            chunks.push(keysToTranslate.slice(i, i + chunkSize));
        }

        // Save each chunk
        chunks.forEach((chunk, index) => {
            const chunkData = {
                locale,
                languageName: langData.name,
                chunkNumber: index + 1,
                totalChunks: chunks.length,
                keysInChunk: chunk.length,
                translations: Object.fromEntries(
                    chunk.map(({ key, source }) => [key, source])
                )
            };

            const chunkFile = path.join(localeDir, `chunk-${String(index + 1).padStart(3, '0')}.json`);
            fs.writeFileSync(chunkFile, JSON.stringify(chunkData, null, 2), 'utf8');
        });

        console.log(`  ✓ ${chunks.length} chunks criados (${keysToTranslate.length} chaves)\n`);

        // Create instruction file
        const instructionFile = path.join(localeDir, 'TRANSLATE-ME.md');
        const instructions = `# Tradução: ${locale} (${langData.name})

## 📋 Instruções para IA do Windsurf

Este diretório contém **${chunks.length} chunks** com **${keysToTranslate.length} chaves** para traduzir de **Português (Brasil)** para **${langData.name}**.

### ✅ Regras de Tradução:

1. **PRESERVE** todos os placeholders: \`{count}\`, \`{name}\`, \`{date}\`, etc.
2. **PRESERVE** tags HTML se presentes
3. **Mantenha** termos técnicos em inglês quando apropriado (API, Dashboard, Email)
4. **Use** terminologia médica/clínica padrão do idioma alvo
5. **Mantenha** o mesmo nível de formalidade
6. **NÃO altere** as chaves (keys), apenas os valores (values)

### 🤖 Como traduzir:

Para cada arquivo \`chunk-XXX.json\`:

1. Leia o objeto \`translations\`
2. Traduza TODOS os valores para ${langData.name}
3. Salve como \`chunk-XXX-translated.json\` com a mesma estrutura:

\`\`\`json
{
  "locale": "${locale}",
  "languageName": "${langData.name}",
  "chunkNumber": 1,
  "totalChunks": ${chunks.length},
  "keysInChunk": 50,
  "translations": {
    "key1": "translated value 1",
    "key2": "translated value 2"
  }
}
\`\`\`

### 🚀 Após traduzir todos os chunks:

Execute:
\`\`\`bash
node scripts/apply-final-translations.js ${locale}
\`\`\`
`;

        fs.writeFileSync(instructionFile, instructions, 'utf8');
    }

    console.log('✅ Chunks criados com sucesso!');
    console.log(`📂 Diretório: ${path.relative(process.cwd(), outputDir)}`);
    console.log('\n🤖 Agora use a IA do Windsurf para traduzir cada chunk!');
}

main();
