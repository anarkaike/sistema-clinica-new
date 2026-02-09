#!/usr/bin/env node

/**
 * OpenHands Bot - Forçando configuração correta
 */

// Forçar reload completo
delete require.cache[require.resolve('dotenv')];
require('dotenv').config();

// Sobrescrever com valores corretos
process.env.TELEGRAM_BOT_TOKEN = '8293088935:AAG_QpNy9l5c7SXBZBd5-C_vpFiZGO-3CVI';
process.env.TELEGRAM_CHAT_ID = '6450629055';

console.log('🚀 OpenHands Bot - Configuração Forçada');
console.log('===================================');
console.log('Token:', process.env.TELEGRAM_BOT_TOKEN.substring(0, 20) + '...');
console.log('Chat ID:', process.env.TELEGRAM_CHAT_ID);

// Executar bot principal
require('./scripts/openhands-bot.js');
