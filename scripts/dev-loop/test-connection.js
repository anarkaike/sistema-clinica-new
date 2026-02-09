#!/usr/bin/env node

/**
 * Test Connection - Verifica conexões básicas
 */

const Redis = require('ioredis');
const https = require('https');
const config = require('./config');

async function testRedis() {
  console.log('🔍 Testando conexão Redis...');
  
  try {
    const redis = new Redis(config.redis);
    
    await redis.ping();
    console.log('✅ Redis conectado com sucesso');
    
    // Testa escrita/leitura
    await redis.set('dev-loop:test', 'ok');
    const value = await redis.get('dev-loop:test');
    
    if (value === 'ok') {
      console.log('✅ Redis读写测试通过');
    }
    
    await redis.quit();
    return true;
  } catch (error) {
    console.error('❌ Falha na conexão Redis:', error.message);
    return false;
  }
}

async function testClickUp() {
  console.log('🔍 Testando conexão ClickUp...');
  
  try {
    const response = await new Promise((resolve, reject) => {
      const url = `https://api.clickup.com/api/v2/list/${config.clickup.listId}`;
      const options = {
        headers: {
          'Authorization': config.clickup.apiToken
        }
      };

      const req = https.request(url, options, (res) => {
        let body = '';
        res.on('data', chunk => body += chunk);
        res.on('end', () => {
          if (res.statusCode === 200) {
            resolve(JSON.parse(body));
          } else {
            reject(new Error(`HTTP ${res.statusCode}`));
          }
        });
      });

      req.on('error', reject);
      req.end();
    });

    console.log('✅ ClickUp conectado');
    console.log(`📋 Lista encontrada: ${response.name || 'N/A'}`);
    return true;
  } catch (error) {
    console.error('❌ Falha na conexão ClickUp:', error.message);
    return false;
  }
}

async function main() {
  console.log('🧪 Testando conexões do Development Loop\n');
  
  const redisOk = await testRedis();
  const clickupOk = await testClickUp();
  
  console.log('\n📊 Resumo:');
  console.log(`Redis: ${redisOk ? '✅ OK' : '❌ Falha'}`);
  console.log(`ClickUp: ${clickupOk ? '✅ OK' : '❌ Falha'}`);
  
  if (redisOk && clickupOk) {
    console.log('\n🎉 Todas as conexões estão OK! Sistema pronto para uso.');
    process.exit(0);
  } else {
    console.log('\n⚠️ Algumas conexões falharam. Verifique a configuração.');
    process.exit(1);
  }
}

if (require.main === module) {
  main().catch(console.error);
}