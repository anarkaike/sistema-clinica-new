#!/usr/bin/env node

/**
 * Teste direto com o token confirmado
 */

const TOKEN = '8293088935:AAG_QpNy9l5c7SXBZBd5-C_vpFiZGO-3CVI';
const CHAT_ID = '8293088935';

console.log('🧪 Teste Direto do Token');
console.log('======================');
console.log('Token:', TOKEN.substring(0, 20) + '...');
console.log('Chat ID:', CHAT_ID);
console.log('');

async function testDirect() {
    try {
        // Testar getMe
        console.log('1️⃣ Testando getMe...');
        const response = await fetch(`https://api.telegram.org/bot${TOKEN}/getMe`);
        const data = await response.json();
        
        console.log('Resposta:', data);
        
        if (data.ok) {
            console.log(`✅ Bot válido: @${data.result.username}`);
            
            // Testar enviar mensagem
            console.log('\n2️⃣ Enviando mensagem...');
            const msgResponse = await fetch(`https://api.telegram.org/bot${TOKEN}/sendMessage`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    chat_id: CHAT_ID,
                    text: '🤖 OpenHands Test - Bot funcionando! ✅'
                })
            });
            
            const msgData = await msgResponse.json();
            console.log('Resposta mensagem:', msgData);
            
            if (msgData.ok) {
                console.log('✅ Mensagem enviada com sucesso!');
                console.log('🎉 OpenHands está pronto para usar!');
            } else {
                console.log('❌ Erro na mensagem:', msgData.description);
            }
        } else {
            console.log('❌ Bot inválido:', data.description);
            console.log('\n💡 Este token não é de um bot válido.');
            console.log('Tokens de bot começam com 10+ dígitos seguidos de :');
            console.log('Ex: 1234567890:ABCdefGHIjklMNOpqrsTUVwxyz');
        }
        
    } catch (error) {
        console.error('❌ Erro:', error.message);
    }
}

testDirect();
