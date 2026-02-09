#!/usr/bin/env node

/**
 * Dashboard - Monitoramento do Development Loop
 * 
 * Exibe status em tempo real do sistema
 */

const Redis = require('ioredis');
const path = require('path');
const config = require(path.join(__dirname, 'config'));

class Dashboard {
  constructor() {
    this.redis = new Redis(config.redis);
  }

  async clearScreen() {
    console.clear();
    console.log('🎯 DEVELOPMENT LOOP DASHBOARD');
    console.log('═'.repeat(50));
    console.log('');
  }

  async getQueueStats() {
    const [tasks, results, deployments, gates] = await Promise.all([
      this.redis.llen(config.redis.queues.tasks),
      this.redis.llen(config.redis.queues.results),
      this.redis.llen(config.redis.queues.deployments),
      this.redis.llen(config.redis.queues.gates)
    ]);

    return { tasks, results, deployments, gates };
  }

  async getProcessInfo() {
    try {
      const { execSync } = require('child_process');
      const ps = execSync('ps aux | grep "dev-loop.js" | grep -v grep', { encoding: 'utf8' });
      return ps.trim().split('\n').length > 0;
    } catch {
      return false;
    }
  }

  async formatBytes(bytes) {
    if (bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  }

  async showStatus() {
    await this.clearScreen();

    // Status do processo
    const isRunning = await this.getProcessInfo();
    console.log(`🔄 Sistema: ${isRunning ? '✅ RODANDO' : '❌ PARADO'}`);
    console.log(`⏰ Última atualização: ${new Date().toLocaleString('pt-BR')}`);
    console.log('');

    // Estatísticas das filas
    const stats = await this.getQueueStats();
    console.log('📊 ESTADO DAS FILAS:');
    console.log(`   📝 Tasks pendentes:     ${stats.tasks}`);
    console.log(`   ✅ Resultados:          ${stats.results}`);
    console.log(`   🚀 Deployments:         ${stats.deployments}`);
    console.log(`   🚦 Gates humanos:       ${stats.gates}`);
    console.log('');

    // Configuração
    console.log('⚙️  CONFIGURAÇÃO:');
    console.log(`   🌐 ClickUp: ${config.clickup.apiToken ? '✅ Configurado' : '❌ Não configurado'}`);
    console.log(`   🤖 OpenHands: ${config.openhands.simulation ? '🎭 Simulação' : '✅ Real'}`);
    console.log(`   📱 Telegram: ${config.telegram.botToken ? '✅ Configurado' : '❌ Não configurado'}`);
    console.log(`   🚀 Auto-deploy: ${config.deployment.autoDeploy.enabled ? '✅ Ativo' : '❌ Inativo'}`);
    console.log('');

    // Status dos componentes
    console.log('🧩 COMPONENTES:');
    console.log(`   📡 Dispatcher:   ${isRunning ? '✅ Ativo' : '❌ Inativo'}`);
    console.log(`   🤖 Consumer:     ${isRunning ? '✅ Ativo' : '❌ Inativo'}`);
    console.log(`   🚦 Gate Manager:  ${isRunning ? '✅ Ativo' : '❌ Inativo'}`);
    console.log(`   🚀 Deployer:      ${isRunning ? '✅ Ativo' : '❌ Inativo'}`);
    console.log(`   📝 Reporter:      ${isRunning ? '✅ Ativo' : '❌ Inativo'}`);
    console.log('');

    // Ações recentes (últimos logs)
    try {
      const fs = require('fs');
      if (fs.existsSync('dev-loop.log')) {
        const logs = fs.readFileSync('dev-loop.log', 'utf8')
          .split('\n')
          .filter(line => line.includes('INFO:'))
          .slice(-3);
        
        if (logs.length > 0) {
          console.log('📋 AÇÕES RECENTES:');
          logs.forEach(log => {
            const match = log.match(/\[([^\]]+)\] INFO: (.+)/);
            if (match) {
              const [, time, action] = match;
              console.log(`   • ${action.trim()}`);
            }
          });
          console.log('');
        }
      }
    } catch (error) {
      // Ignora erros de log
    }

    // Comandos disponíveis
    console.log('🎮 COMANDOS:');
    console.log('   • node dashboard.js          - Atualizar dashboard');
    console.log('   • node dev-loop.js status     - Status detalhado');
    console.log('   • node demo-turbo.js          - Testar sistema');
    console.log('   • tail -f dev-loop.log        - Ver logs em tempo real');
    console.log('');

    // Resumo
    const totalItems = stats.tasks + stats.results + stats.deployments + stats.gates;
    let health = '🟢 SAUDÁVEL';
    
    if (!isRunning) health = '🔴 CRÍTICO';
    else if (stats.tasks > 10) health = '🟡 ATENÇÃO';
    else if (totalItems === 0) health = '🟡 OCIOSO';

    console.log(`💓 SAÚDE DO SISTEMA: ${health}`);
    
    if (health === '🔴 CRÍTICO') {
      console.log('   ⚠️  Sistema não está rodando!');
    } else if (health === '🟡 ATENÇÃO') {
      console.log('   ⚠️  Muitas tasks acumuladas!');
    } else if (health === '🟡 OCIOSO') {
      console.log('   ℹ️  Sistema ocioso, aguardando tasks.');
    } else {
      console.log('   ✅ Sistema operando normalmente!');
    }
  }

  async start() {
    console.log('🎯 Iniciando dashboard do Development Loop...');
    console.log('Pressione Ctrl+C para parar.');
    console.log('');

    // Exibe status inicial
    await this.showStatus();

    // Atualiza a cada 10 segundos
    const interval = setInterval(async () => {
      await this.showStatus();
    }, 10000);

    // Graceful shutdown
    process.on('SIGINT', () => {
      clearInterval(interval);
      console.log('\n👋 Dashboard encerrado.');
      process.exit(0);
    });
  }
}

if (require.main === module) {
  new Dashboard().start().catch(console.error);
}

module.exports = Dashboard;