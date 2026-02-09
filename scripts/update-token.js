#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

console.log('🔧 Forçando atualização do token...');

// Ler .env atual
const envPath = path.join(process.cwd(), '.env');
let content = fs.readFileSync(envPath, 'utf8');

console.log('Token atual no arquivo:');
const match = content.match(/TELEGRAM_BOT_TOKEN=(.+)/);
if (match) {
    console.log(match[1]);
}

// Perguntar pelo novo token
console.log('\n📝 Por favor, digite o novo token do bot:');
console.log('Exemplo: 1234567890:ABC-DEF1234ghIkl-zyx57W2v1u123ew11');
console.log('\nPara atualizar manualmente:');
console.log('1. Abra o arquivo .env');
console.log('2. Procure por TELEGRAM_BOT_TOKEN=');
console.log('3. Substitua pelo token real do BotFather');
console.log('4. Salve o arquivo');

// Testar token atual
const token = match ? match[1] : null;
if (token && token !== '8293088935:AAG_QpNy9l5c7SXBZBd5-C_vpFiZGO-3CVI') {
    console.log('\n✅ Token parece válido! Testando...');
    
    // Testar sem dotenv
    (async () => {
        try {
            const response = await fetch(`https://api.telegram.org/bot${token}/getMe`);
            const data = await response.json();
            
            if (data.ok) {
                console.log('✅ Bot válido:', data.result.username);
                console.log('🎉 Parabéns! Seu bot está configurado!');
                console.log('💡 Agora execute: node scripts/openhands-bot.js');
            } else {
                console.log('❌ Token ainda inválido:', data.description);
            }
        } catch (error) {
            console.error('❌ Erro:', error.message);
        }
    })();
} else {
    console.log('\n❌ Token ainda é o antigo ou inválido');
    console.log('Por favor, atualize o token no arquivo .env');
}
