#!/usr/bin/env node

/**
 * Script de Migração: console.log → logger
 * 
 * Migra automaticamente console.* para logger.* em arquivos TypeScript/Vue
 * 
 * Uso:
 *   node scripts/migrate-to-logger.js
 */

const fs = require('fs');
const path = require('path');
const glob = require('glob');

const DRY_RUN = process.argv.includes('--dry-run');
const VERBOSE = process.argv.includes('--verbose');

// Padrões de arquivos para processar
const PATTERNS = [
    'resources/js/**/*.ts',
    'resources/js/**/*.vue',
    '!resources/js/utils/logger.ts', // Excluir o próprio logger
    '!resources/js/**/*.spec.ts',    // Excluir testes por enquanto
    '!resources/js/**/*.test.ts',
];

// Mapeamento de substituições
const REPLACEMENTS = [
    {
        pattern: /console\.log\(/g,
        replacement: 'logger.log(',
        description: 'console.log → logger.log'
    },
    {
        pattern: /console\.error\(/g,
        replacement: 'logger.error(',
        description: 'console.error → logger.error'
    },
    {
        pattern: /console\.warn\(/g,
        replacement: 'logger.warn(',
        description: 'console.warn → logger.warn'
    },
    {
        pattern: /console\.info\(/g,
        replacement: 'logger.info(',
        description: 'console.info → logger.info'
    },
    {
        pattern: /console\.debug\(/g,
        replacement: 'logger.debug(',
        description: 'console.debug → logger.debug'
    },
    {
        pattern: /console\.table\(/g,
        replacement: 'logger.table(',
        description: 'console.table → logger.table'
    },
];

// Estatísticas
const stats = {
    filesProcessed: 0,
    filesModified: 0,
    replacements: {},
};

function ensureLoggerImport(content, filePath) {
    const isVue = filePath.endsWith('.vue');
    const hasLoggerImport = /import\s+{\s*logger\s*}\s+from\s+['"]@\/utils\/logger['"]/g.test(content);

    if (hasLoggerImport) {
        return content;
    }

    if (isVue) {
        // Em arquivos Vue, adicionar import no <script setup>
        const scriptSetupMatch = content.match(/<script\s+setup(?:\s+lang="ts")?\s*>/);
        if (scriptSetupMatch) {
            const insertPos = scriptSetupMatch.index + scriptSetupMatch[0].length;
            return content.slice(0, insertPos) +
                "\nimport { logger } from '@/utils/logger'" +
                content.slice(insertPos);
        }
    } else {
        // Em arquivos TS, adicionar no topo após outros imports
        const lastImportMatch = Array.from(content.matchAll(/^import\s+.+$/gm)).pop();
        if (lastImportMatch) {
            const insertPos = lastImportMatch.index + lastImportMatch[0].length;
            return content.slice(0, insertPos) +
                "\nimport { logger } from '@/utils/logger'" +
                content.slice(insertPos);
        } else {
            // Se não há imports, adicionar no topo
            return "import { logger } from '@/utils/logger'\n\n" + content;
        }
    }

    return content;
}

function processFile(filePath) {
    stats.filesProcessed++;

    let content = fs.readFileSync(filePath, 'utf8');
    let modified = false;
    let fileReplacements = 0;

    // Aplicar substituições
    REPLACEMENTS.forEach(({ pattern, replacement, description }) => {
        const matches = content.match(pattern);
        if (matches) {
            content = content.replace(pattern, replacement);
            modified = true;
            fileReplacements += matches.length;

            if (!stats.replacements[description]) {
                stats.replacements[description] = 0;
            }
            stats.replacements[description] += matches.length;
        }
    });

    if (modified) {
        // Adicionar import do logger se necessário
        content = ensureLoggerImport(content, filePath);

        stats.filesModified++;

        if (VERBOSE) {
            console.log(`✅ ${filePath} (${fileReplacements} substituições)`);
        }

        if (!DRY_RUN) {
            fs.writeFileSync(filePath, content, 'utf8');
        }
    } else if (VERBOSE) {
        console.log(`⏭️  ${filePath} (sem alterações)`);
    }
}

function main() {
    console.log('🚀 Iniciando migração console.* → logger.*\n');

    if (DRY_RUN) {
        console.log('⚠️  Modo DRY RUN ativado - nenhum arquivo será modificado\n');
    }

    // Coletar todos os arquivos
    const files = [];
    PATTERNS.forEach(pattern => {
        if (pattern.startsWith('!')) {
            // Padrões de exclusão serão tratados pelo glob
            return;
        }
        const matches = glob.sync(pattern, {
            ignore: PATTERNS.filter(p => p.startsWith('!')).map(p => p.slice(1))
        });
        files.push(...matches);
    });

    console.log(`📁 Encontrados ${files.length} arquivos para processar\n`);

    // Processar arquivos
    files.forEach(processFile);

    // Exibir estatísticas
    console.log('\n📊 Estatísticas:\n');
    console.log(`  Arquivos processados: ${stats.filesProcessed}`);
    console.log(`  Arquivos modificados: ${stats.filesModified}`);
    console.log('\n  Substituições por tipo:');

    Object.entries(stats.replacements).forEach(([desc, count]) => {
        console.log(`    ${desc}: ${count}`);
    });

    const totalReplacements = Object.values(stats.replacements).reduce((a, b) => a + b, 0);
    console.log(`\n  Total de substituições: ${totalReplacements}`);

    if (DRY_RUN) {
        console.log('\n⚠️  Execute sem --dry-run para aplicar as mudanças');
    } else {
        console.log('\n✅ Migração concluída com sucesso!');
    }
}

main();
