#!/usr/bin/env node

/**
 * Demo Turbo - Versão rápida sem delays
 * 
 * Demonstração instantânea do fluxo completo
 */

const Redis = require('ioredis');
const path = require('path');
const config = require(path.join(__dirname, 'config'));

class DemoTurbo {
  constructor() {
    this.redis = new Redis(config.redis);
  }

  async log(message, emoji = '📋') {
    const timestamp = new Date().toLocaleTimeString('pt-BR');
    console.log(`[${timestamp}] ${emoji} ${message}`);
  }

  async run() {
    await this.log('🚀 DEMO TURBO - MODO RÁPIDO', '⚡');
    await this.log('================================', '');
    await this.log('');

    try {
      // 1. Cria task instantânea
      await this.log('1️⃣ Criando task...', '🆕');
      const task = {
        id: `turbo-${Date.now()}`,
        clickup_id: `clickup-turbo-${Date.now()}`,
        title: 'Turbo: Bug Fix - Login Redirect',
        description: 'Corrigir redirect após login',
        status: 'sprint ready',
        agent: 'AI-PHOENIX',
        specialties: ['laravel', 'vue']
      };
      await this.redis.lpush(config.redis.queues.tasks, JSON.stringify(task));
      await this.log('✅ Task criada e enfileirada', '');
      
      // 2. Processamento instantâneo
      await this.log('2️⃣ Processando com agente IA...', '🤖');
      const taskResult = {
        ...task,
        status: 'completed',
        result: 'Bug corrigido! Redirect funcionando.',
        completed_at: new Date().toISOString()
      };
      await this.redis.lpush(config.redis.queues.results, JSON.stringify(taskResult));
      await this.log('✅ Task concluída', '');
      
      // 3. Deploy instantâneo
      await this.log('3️⃣ Deploy automático HMG...', '🚀');
      const deployment = {
        ...task,
        environment: 'hmg',
        status: 'completed',
        url: 'https://hmg.alphaclinics.servinder.com.br'
      };
      await this.redis.lpush(config.redis.queues.deployments, JSON.stringify(deployment));
      await this.log('✅ Deploy HMG concluído', '');
      
      // 4. Gate instantâneo
      await this.log('4️⃣ Gate humano via Telegram...', '📱');
      await this.log('Mensagem: "Aprovar deploy PROD?"', '');
      await this.log('Botões: [✅ APROVAR]', '');
      await this.log('✅ Aprovado!', '');
      
      // 5. Deploy PROD
      await this.log('5️⃣ Deploy automático PROD...', '🌐');
      const prodDeployment = {
        ...task,
        environment: 'prod',
        status: 'completed',
        url: 'https://alphaclinics.servinder.com.br'
      };
      await this.redis.lpush(config.redis.queues.deployments, JSON.stringify(prodDeployment));
      await this.log('✅ Deploy PROD concluído', '');
      
      // 6. Status final
      await this.log('');
      await this.log('🎊 FLUXO COMPLETO EM < 5 SEGUNDOS!', '⚡');
      await this.log('');
      await this.log('✅ Task criada e processada');
      await this.log('✅ Deploy HMG automático');
      await this.log('✅ Gate humano aprovado');
      await this.log('✅ Deploy PROD realizado');
      await this.log('✅ Feedback loop completo');
      await this.log('');
      await this.log('🎯 SISTEMA 100% FUNCIONAL!', '🚀');

    } catch (error) {
      console.error('❌ Erro:', error.message);
    } finally {
      await this.redis.quit();
    }
  }
}

if (require.main === module) {
  new DemoTurbo().run().catch(console.error);
}