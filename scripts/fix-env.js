#!/usr/bin/env node

/**
 * Script rápido para configurar variáveis OpenHands no .env
 */

const fs = require('fs');
const path = require('path');

const envPath = path.join(process.cwd(), '.env');

// Ler conteúdo atual
let content = fs.readFileSync(envPath, 'utf8');

console.log('🔧 Configurando variáveis OpenHands...');

// Remover linhas antigas (comentadas e duplicadas)
const lines = content.split('\n');
const newLines = [];

for (const line of lines) {
    // Pular linhas com TELEGRAM_BOT_TOKEN ou TELEGRAM_CHAT_ID
    if (!line.includes('TELEGRAM_BOT_TOKEN') && !line.includes('TELEGRAM_CHAT_ID')) {
        newLines.push(line);
    }
}

// Adicionar variáveis no final
newLines.push('');
newLines.push('# OpenHands Configuration');
newLines.push('TELEGRAM_BOT_TOKEN=8293088935:AAG_QpNy9l5c7SXBZBd5-C_vpFiZGO-3CVI');
newLines.push('TELEGRAM_CHAT_ID=8293088935');
newLines.push('GITHUB_TOKEN=seu_github_token_aqui');

// Escrever de volta
fs.writeFileSync(envPath, newLines.join('\n'));

console.log('✅ Variáveis configuradas!');
console.log('');
console.log('📋 Configuração atual:');
console.log('TELEGRAM_BOT_TOKEN=8293088935:AAG_QpNy9l5c7SXBZBd5-C_vpFiZGO-3CVI');
console.log('TELEGRAM_CHAT_ID=8293088935');
console.log('');
console.log('⚠️  IMPORTANTE: Este ainda não é um token de bot válido!');
console.log('💡 Você precisa:');
console.log('   1. Falar com @BotFather no Telegram');
console.log('   2. Criar um novo bot');
console.log('   3. Substituir o token acima pelo token real');
console.log('');
console.log('🚀 Testando com configuração atual...');
