#!/usr/bin/env node

// Teste direto sem cache
const fs = require('fs');
const path = require('path');

// Ler .env diretamente
const envPath = path.join(process.cwd(), '.env');
const envContent = fs.readFileSync(envPath, 'utf8');

// Parse manual
const envConfig = {};
envContent.split('\n').forEach(line => {
    const [key, ...valueParts] = line.split('=');
    if (key && valueParts.length > 0) {
        envConfig[key.trim()] = valueParts.join('=').trim();
    }
});

console.log('🚀 OpenHands Bot - Teste Direto');
console.log('============================');
console.log('Token:', envConfig.TELEGRAM_BOT_TOKEN?.substring(0, 20) + '...');
console.log('Chat ID:', envConfig.TELEGRAM_CHAT_ID);

// Importar e executar bot com config manual
process.env.TELEGRAM_BOT_TOKEN = envConfig.TELEGRAM_BOT_TOKEN;
process.env.TELEGRAM_CHAT_ID = envConfig.TELEGRAM_CHAT_ID;

require('./scripts/openhands-bot.js');
