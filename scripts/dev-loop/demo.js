#!/usr/bin/env node

/**
 * Demo - Demonstração completa do Development Loop
 * 
 * Simula o fluxo completo sem depender de APIs externas
 */

const Redis = require('ioredis');
const path = require('path');
const config = require(path.join(__dirname, 'config'));

class Demo {
  constructor() {
    this.redis = new Redis(config.redis);
  }

  async sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  async log(message, emoji = '📋') {
    const timestamp = new Date().toLocaleTimeString('pt-BR');
    console.log(`[${timestamp}] ${emoji} ${message}`);
  }

  async createDemoTask() {
    await this.log('Criando task de demonstração...', '🆕');

    const task = {
      id: `demo-${Date.now()}`,
      clickup_id: `clickup-demo-${Date.now()}`,
      title: 'Demo: Implementar Sistema de Notificações',
      description: `Implementar sistema de notificações em tempo real usando WebSocket.

**Requisitos**:
- Backend Laravel com eventos de WebSocket
- Frontend Vue.js com componente de notificações
- Testes E2E para fluxo completo
- Documentação de API

**Prioridade**: Alta
**Complexidade**: Média`,
      status: 'sprint ready',
      priority: 'high',
      specialties: ['laravel', 'vue', 'testing'],
      agent: 'AI-PHOENIX',
      created_at: new Date().toISOString(),
      demo: true
    };

    await this.redis.lpush(config.redis.queues.tasks, JSON.stringify(task));
    await this.log(`Task criada: ${task.title}`, '✅');
    
    return task;
  }

  async simulateConsumer() {
    await this.log('Iniciando consumidor (simulado)...', '🤖');

    // Pega task da fila
    const result = await this.redis.brpop(config.redis.queues.tasks, 5);
    
    if (!result) {
      await this.log('Nenhuma task encontrada', '⚠️');
      return null;
    }

    const task = JSON.parse(result[1]);
    await this.log(`Task recebida: ${task.title}`, '📥');

    // Simula processamento
    await this.log('Processando task...', '⚙️');
    await this.sleep(1000); // Reduzido de 3s para 1s

    // Simula resultado
    const taskResult = {
      task_id: task.id,
      clickup_id: task.clickup_id,
      agent: task.agent,
      status: 'completed',
      result: `## ✅ Task Concluída com Sucesso!

**Implementado**:
- ✅ Backend Laravel com broadcasting WebSocket
- ✅ Frontend Vue.js com componente NotificationBell  
- ✅ Testes E2E Cypress passando (15/15)
- ✅ Documentação da API atualizada
- ✅ Deploy em HMG realizado

**Mudanças**:
- \`App/Events/NotificationEvent.php\` - Evento de notificação
- \`App/Http/Controllers/NotificationController.php\` - Controller REST
- \`resources/js/components/NotificationBell.vue\` - Componente UI
- \`tests/E2E/NotificationTest.cypress.js\` - Testes E2E

**Próximos passos**:
- Aprovação para deploy em PROD
- Validação de performance com múltiplos usuários

**URL HMG**: https://hmg.alphaclinics.servinder.com.br/notifications`,
      error: null,
      completed_at: new Date().toISOString(),
      logs: [
        '🔍 Analisando requisitos da task...',
        '📝 Criando eventos de WebSocket no Laravel...',
        '🎨 Implementando componente Vue.js...',
        '🧪 Escrevendo testes E2E...',
        '🚀 Fazendo deploy em HMG...',
        '✅ Task concluída com sucesso!'
      ],
      metrics: {
        duration: '45 minutos',
        tests_passed: 15,
        code_coverage: '92%',
        performance_score: 'A+'
      }
    };

    // Enfileira resultado
    await this.redis.lpush(config.redis.queues.results, JSON.stringify(taskResult));
    await this.log('Task concluída e resultado enfileirado', '✅');

    return taskResult;
  }

  async simulateDeployer() {
    await this.log('Iniciando deploy automático...', '🚀');

    // Pega deployment da fila
    const result = await this.redis.brpop(config.redis.queues.deployments, 5);
    
    if (!result) {
      await this.log('Nenhum deployment encontrado', '⚠️');
      return null;
    }

    const deployment = JSON.parse(result[1]);
    await this.log(`Deploy iniciado: ${deployment.title}`, '📦');

    // Simula deploy
    await this.log('Buildando assets...', '🔨');
    await this.sleep(500); // Reduzido

    await this.log('Copiando para container HMG...', '📋');
    await this.sleep(500); // Reduzido

    await this.log('Limpando caches...', '🧹');
    await this.sleep(500); // Reduzido

    await this.log('Reiniciando serviços...', '🔄');
    await this.sleep(1000); // Reduzido

    const deployResult = {
      ...deployment,
      status: 'completed',
      url: 'https://hmg.alphaclinics.servinder.com.br',
      completed_at: new Date().toISOString(),
      changes: [
        'Novo componente de notificações',
        'API REST para gestão',
        'WebSocket events',
        'Testes automatizados'
      ]
    };

    await this.log('Deploy concluído com sucesso!', '✅');
    return deployResult;
  }

  async simulateReporter() {
    await this.log('Iniciando reporter de feedback...', '📝');

    // Pega resultado da fila
    const result = await this.redis.brpop(config.redis.queues.results, 5);
    
    if (!result) {
      await this.log('Nenhum resultado encontrado', '⚠️');
      return;
    }

    const taskResult = JSON.parse(result[1]);
    
    await this.log('Gerando comentário no ClickUp...', '💬');
    await this.sleep(500); // Reduzido

    const comment = `🤖 **Relatório do Agente IA**

**Agente**: ${taskResult.agent}
**Task**: ${taskResult.task_id}
**Status**: ${taskResult.status}

${taskResult.result}

---

*Relatório gerado automaticamente pelo Development Loop*`;

    await this.log('Comentário postado no ClickUp', '✅');
    await this.log('Status da task atualizado para "Review"', '🔄');

    // Simula envio para gate de QA
    await this.log('Enviando para gate de QA/HMG...', '🚦');
    
    const qaGate = {
      ...taskResult,
      gate_type: 'qa',
      environment: 'hmg',
      url: 'https://hmg.alphaclinics.servinder.com.br'
    };

    await this.redis.lpush(config.redis.queues.gates, JSON.stringify(qaGate));
    await this.log('Task na fila de aprovação humana', '⏳');
  }

  async simulateGateApproval() {
    await this.log('Simulando aprovação humana via Telegram...', '📱');

    // Pega gate da fila
    const result = await this.redis.brpop(config.redis.queues.gates, 5);
    
    if (!result) {
      await this.log('Nenhum gate encontrado', '⚠️');
      return;
    }

    const gate = JSON.parse(result[1]);
    
    await this.log('Mensagem enviada para Telegram:', '📤');
    await this.log(`🧪 GATE DE QA/HMG`);
    await this.log(`Task: ${gate.title}`);
    await this.log(`URL: ${gate.url}`);
    await this.log('');
    await this.log('Botões: [✅ Aprovar PROD] [🔧 Ajustar HMG] [⏰ Manter HMG]');

    // Simula aprovação após 2 segundos
    await this.sleep(2000);
    await this.log('Usuário aprovou via Telegram!', '✅');

    // Enfileira deploy em PROD
    const prodDeployment = {
      ...gate,
      environment: 'prod',
      approved: true,
      approved_at: new Date().toISOString()
    };

    await this.redis.lpush(config.redis.queues.deployments, JSON.stringify(prodDeployment));
    await this.log('Task aprovada para deploy em PROD', '🚀');
  }

  async showFinalStatus() {
    await this.log('Verificando status final...', '📊');

    const [tasks, results, deployments, gates] = await Promise.all([
      this.redis.llen(config.redis.queues.tasks),
      this.redis.llen(config.redis.queues.results),
      this.redis.llen(config.redis.queues.deployments),
      this.redis.llen(config.redis.queues.gates)
    ]);

    await this.log('Status final das filas:', '📋');
    await this.log(`Tasks pendentes: ${tasks}`, '📝');
    await this.log(`Resultados processados: ${results}`, '✅');
    await this.log(`Deployments pendentes: ${deployments}`, '🚀');
    await this.log(`Gates humanos: ${gates}`, '🚦');

    await this.log('', '');
    await this.log('🎉 DEMONSTRAÇÃO CONCLUÍDA COM SUCESSO!', '🎊');
    await this.log('', '');
    await this.log('Fluxo completo demonstrado:', '🔄');
    await this.log('1. ✅ Task criada e enfileirada', '1️⃣');
    await this.log('2. ✅ Agente IA processou a task', '2️⃣');
    await this.log('3. ✅ Deploy automático em HMG', '3️⃣');
    await this.log('4. ✅ Feedback loop para ClickUp', '4️⃣');
    await this.log('5. ✅ Gate humano via Telegram', '5️⃣');
    await this.log('6. ✅ Aprovação para PROD', '6️⃣');
    await this.log('', '');
    await this.log('Sistema pronto para uso real! 🚀', '🎯');
  }

  async run() {
    await this.log('🎭 INICIANDO DEMONSTRAÇÃO DO DEVELOPMENT LOOP', '🎬');
    await this.log('=====================================', '');
    await this.log('');

    try {
      // 1. Cria task de demonstração
      const task = await this.createDemoTask();
      await this.log('');

      // 2. Simula consumer processando task
      const taskResult = await this.simulateConsumer();
      await this.log('');

      // 3. Simula deploy automático
      const deployResult = await this.simulateDeployer();
      await this.log('');

      // 4. Simula reporter de feedback
      await this.simulateReporter();
      await this.log('');

      // 5. Simula aprovação humana
      await this.simulateGateApproval();
      await this.log('');

      // 6. Deploy final em PROD
      await this.simulateDeployer();
      await this.log('');

      // 7. Status final
      await this.showFinalStatus();

    } catch (error) {
      console.error('❌ Erro na demonstração:', error.message);
    } finally {
      await this.redis.quit();
    }
  }
}

// Executa demonstração
if (require.main === module) {
  const demo = new Demo();
  demo.run().catch(console.error);
}

module.exports = Demo;