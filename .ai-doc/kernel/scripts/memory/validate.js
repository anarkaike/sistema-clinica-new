#!/usr/bin/env node
/**
 * Valida se arquivos essenciais do módulo de memória existem
 * e se os caminhos configurados no system-config.json apontam para diretórios reais.
 */

const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '../../../..');
const memoryDir = path.join(root, '.ai-doc/data/memory');
const requiredFiles = [
    'project-state.json',
    'tech-stack.md',
    'user-preferences.md',
    'system-config.json',
    'me.json',
    'memory-log.md'
];

let hasError = false;

requiredFiles.forEach(file => {
    const filePath = path.join(memoryDir, file);
    if (!fs.existsSync(filePath)) {
        hasError = true;
        console.error(`❌ Arquivo ausente: ${filePath}`);
    } else {
        console.log(`✅ ${filePath}`);
    }
});

// Validar paths do system-config
const systemConfigPath = path.join(memoryDir, 'system-config.json');
if (fs.existsSync(systemConfigPath)) {
    const config = JSON.parse(fs.readFileSync(systemConfigPath, 'utf-8'));
    if (config.paths) {
        Object.entries(config.paths).forEach(([key, relativePath]) => {
            const absolute = path.join(root, relativePath);
            if (!fs.existsSync(absolute)) {
                hasError = true;
                console.error(`❌ Path inexistente (${key}): ${relativePath}`);
            } else {
                console.log(`✅ Path (${key}) -> ${relativePath}`);
            }
        });
    }
}

if (hasError) {
    console.error('⚠️ Validação encontrou problemas. Consulte mensagens acima.');
    process.exit(1);
}

console.log('🎉 Todos os arquivos e paths do módulo de memória estão válidos.');
