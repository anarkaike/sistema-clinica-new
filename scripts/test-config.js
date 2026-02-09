#!/usr/bin/env node

// Forçar reload do .env
delete require.cache[require.resolve('dotenv')];
require('dotenv').config();

console.log('🔍 Verificando configuração atual:');
console.log('================================');
console.log('Token:', process.env.TELEGRAM_BOT_TOKEN ? process.env.TELEGRAM_BOT_TOKEN.substring(0, 30) + '...' : '❌ Não encontrado');
console.log('Chat ID:', process.env.TELEGRAM_CHAT_ID || '❌ Não encontrado');

// Testar token
async function testToken() {
    const token = process.env.TELEGRAM_BOT_TOKEN;
    const chatId = process.env.TELEGRAM_CHAT_ID;
    
    if (!token || !chatId) {
        console.log('\n❌ Variáveis não encontradas');
        return;
    }
    
    console.log('\n🧪 Testando token...');
    
    try {
        const response = await fetch(`https://api.telegram.org/bot${token}/getMe`);
        const data = await response.json();
        
        if (data.ok) {
            console.log('✅ Bot válido:', data.result.username);
            
            // Testar enviar mensagem
            console.log('\n📤 Enviando mensagem de teste...');
            const msgResponse = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    chat_id: chatId,
                    text: '🤖 OpenHands Test - Configuração OK! ✅'
                })
            });
            
            const msgData = await msgResponse.json();
            if (msgData.ok) {
                console.log('✅ Mensagem enviada com sucesso!');
            } else {
                console.log('❌ Erro ao enviar:', msgData.description);
                console.log('\n💡 Possíveis soluções:');
                console.log('   1. Verifique se o chat_id está correto');
                console.log('   2. Envie uma mensagem para o bot primeiro');
            }
        } else {
            console.log('❌ Token inválido:', data.description);
            console.log('\n🔧 Você precisa:');
            console.log('   1. Falar com @BotFather no Telegram');
            console.log('   2. Criar um novo bot');
            console.log('   3. Usar o token fornecido pelo BotFather');
        }
    } catch (error) {
        console.error('❌ Erro:', error.message);
    }
}

testToken();
