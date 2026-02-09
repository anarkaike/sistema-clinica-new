#!/usr/bin/env node

/**
 * Teste de Configuração Telegram
 */

require('dotenv').config();

const BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;
const CHAT_ID = process.env.TELEGRAM_CHAT_ID;

console.log('🔍 Verificando configuração do Telegram...');
console.log('=========================================');
console.log('BOT_TOKEN:', BOT_TOKEN ? `${BOT_TOKEN.substring(0, 10)}...` : '❌ Não configurado');
console.log('CHAT_ID:', CHAT_ID || '❌ Não configurado');
console.log('');

async function testTelegramBot() {
    try {
        // 1. Testar se o bot é válido
        console.log('1️⃣ Testando informações do bot...');
        const botInfo = await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/getMe`);
        const botData = await botInfo.json();
        
        if (botData.ok) {
            console.log(`✅ Bot encontrado: @${botData.result.username}`);
        } else {
            console.log('❌ Bot inválido:', botData.description);
            return;
        }
        
        // 2. Verificar updates recentes
        console.log('\n2️⃣ Buscando updates recentes...');
        const updates = await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/getUpdates`);
        const updatesData = await updates.json();
        
        if (updatesData.ok && updatesData.result.length > 0) {
            console.log('✅ Updates encontrados:');
            updatesData.result.forEach((update, index) => {
                if (update.message) {
                    const chatId = update.message.chat.id;
                    const user = update.message.from.first_name || update.message.from.username;
                    console.log(`   ${index + 1}. Chat ID: ${chatId} (User: ${user})`);
                }
            });
            
            // 3. Testar envio de mensagem
            console.log('\n3️⃣ Testando envio de mensagem...');
            const testMsg = await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    chat_id: CHAT_ID,
                    text: '🤖 OpenHands Bot Test - Configuração OK! ✅'
                })
            });
            
            const msgResult = await testMsg.json();
            if (msgResult.ok) {
                console.log('✅ Mensagem enviada com sucesso!');
                console.log('🎉 Seu OpenHands está funcionando perfeitamente!');
            } else {
                console.log('❌ Erro ao enviar mensagem:', msgResult.description);
                console.log('\n💡 Possíveis soluções:');
                console.log('   1. Verifique se o CHAT_ID está correto');
                console.log('   2. Envie uma mensagem para o bot primeiro');
                console.log('   3. Use o chat_id mais recente dos updates acima');
            }
        } else {
            console.log('❌ Nenhum update encontrado');
            console.log('💡 Envie uma mensagem para seu bot primeiro!');
        }
        
    } catch (error) {
        console.error('❌ Erro:', error.message);
    }
}

testTelegramBot();
