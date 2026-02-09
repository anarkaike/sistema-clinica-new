#!/usr/bin/env node

/**
 * Task Consumer - Redis Queue → OpenHands
 * 
 * Consome tasks da fila Redis, despacha para OpenHands
 * e gerencia o ciclo de vida da execução
 */

const Redis = require('ioredis');
const https = require('https');
const fs = require('fs');
const path = require('path');
const config = require('./config');

class TaskConsumer {
  constructor() {
    this.redis = new Redis(config.redis);
    this.running = false;
    this.activeTasks = new Map(); // tasks em execução
    this.taskResults = new Map(); // cache de resultados
    
    this.ensureLogDirectory();
  }

  ensureLogDirectory() {
    const logDir = path.dirname(config.logging.file);
    if (!fs.existsSync(logDir)) {
      fs.mkdirSync(logDir, { recursive: true });
    }
  }

  log(level, message, data = {}) {
    const timestamp = new Date().toISOString();
    const logEntry = {
      timestamp,
      level,
      component: 'consumer',
      message,
      data
    };
    
    console.log(`[${timestamp}] ${level.toUpperCase()}: ${message}`, data);
    
    try {
      const logLine = JSON.stringify(logEntry) + '\n';
      fs.appendFileSync(config.logging.file, logLine);
    } catch (error) {
      console.error('Erro ao salvar log:', error.message);
    }
  }

  // Faz requisição para API do OpenHands
  async makeOpenHandsRequest(endpoint, method = 'POST', data = null) {
    return new Promise((resolve, reject) => {
      const url = `${config.openhands.baseUrl}${endpoint}`;
      const options = {
        method,
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${config.openhands.apiToken}`
        }
      };

      const req = https.request(url, options, (res) => {
        let body = '';
        res.on('data', chunk => body += chunk);
        res.on('end', () => {
          try {
            const response = JSON.parse(body);
            if (res.statusCode >= 200 && res.statusCode < 300) {
              resolve(response);
            } else {
              reject(new Error(`OpenHands API Error ${res.statusCode}: ${response.error || body}`));
            }
          } catch (e) {
            reject(new Error(`Invalid JSON: ${body.substring(0, 200)}`));
          }
        });
      });

      req.on('error', reject);

      if (data) {
        req.write(JSON.stringify(data));
      }

      req.end();
    });
  }

  // Cria prompt para o agente OpenHands baseado no tipo de task
  createAgentPrompt(task) {
    const specialties = task.specialties.join(', ');
    
    let prompt = `Você é ${task.agent}, especialista em ${specialties}.

## Task do ClickUp
**Título**: ${task.title}
**Descrição**: ${task.description}
**Prioridade**: ${task.priority}
**URL**: ${task.url}

## Contexto do Projeto
- **Projeto**: Sistema Clínica (Laravel 12 + Vue.js 3 + Inertia.js + Tailwind CSS)
- **Workspace**: /root/projects/dev/sistema-clinica-new
- **Ambientes**: DEV, HMG, PROD (todos funcionando via HTTPS)
- **Banco**: PostgreSQL
- **Testes**: PHPUnit (backend), Cypress (E2E)

## Suas Responsabilidades
1. **Analisar** a task e entender o requisito
2. **Implementar** a solução seguindo as boas práticas
3. **Testar** sua implementação (unit + E2E se aplicável)
4. **Documentar** mudanças relevantes
5. **Comentar** no Pull Request/Commit

## Diretrizes Específicas`;

    // Adiciona diretrizes baseadas na especialidade
    if (task.specialties.includes('vue')) {
      prompt += `

### Vue.js/Frontend
- Use Composition API com <script setup>
- Componentes devem ser TypeScript (se aplicável)
- Siga padrões de acessibilidade (ARIA)
- Teste com Cypress se for componente UI
- Use Tailwind CSS para estilos`;
    }

    if (task.specialties.includes('laravel')) {
      prompt += `

### Laravel/Backend
- Siga padrões de arquitetura Laravel
- Use Repositories e Services quando aplicável
- Validações via FormRequest
- Testes unitários com PHPUnit
- Migrações reversíveis`;
    }

    if (task.specialties.includes('testing')) {
      prompt += `

### Testes
- Escreva testes antes ou junto com o código
- Use factories para dados de teste
- Testes E2E com Cypress para fluxos críticos
- Cobertura mínima de 80% para código novo`;
    }

    if (task.specialties.includes('security')) {
      prompt += `

### Segurança
- Valide todos os inputs do usuário
- Use CSRF tokens
- Implemente rate limiting se aplicável
- Verifique permissões (RBAC)
- Não exponha dados sensíveis`;
    }

    prompt += `

## Entregáveis Esperados
1. **Código** implementado e funcionando
2. **Testes** passando
3. **Documentação** atualizada se necessário
4. **Deploy** em ambiente HMG (automático se testes passarem)

## Comandos Úteis
\`\`\`bash
# Rodar testes
npm run test          # Frontend
php artisan test     # Backend

# Deploy em HMG
./scripts/deploy-to-hmg.sh

# Verificar logs
tail -f storage/logs/laravel.log
\`\`\`

Por favor, execute esta task e reporte o resultado. Se precisar de esclarecimentos, pergunte antes de prosseguir.`;

    return prompt;
  }

  // Despacha task para OpenHands
  async dispatchToOpenHands(task) {
    try {
      // Modo simulação para testes
      if (config.openhands.simulation) {
        this.log('info', 'Modo simulação: simulando despacho para OpenHands', {
          task_id: task.id,
          agent: task.agent
        });

        // Simula tempo de processamento
        await new Promise(resolve => setTimeout(resolve, 2000));

        return {
          success: true,
          openhands_task_id: `sim_${task.id}_${Date.now()}`,
          started_at: new Date().toISOString(),
          simulated: true
        };
      }

      const prompt = this.createAgentPrompt(task);
      
      const requestData = {
        task_id: task.id,
        agent: task.agent,
        prompt: prompt,
        context: {
          project: 'sistema-clinica-new',
          workspace: '/root/projects/dev/sistema-clinica-new',
          clickup_url: task.url,
          priority: task.priority,
          specialties: task.specialties
        },
        timeout: config.performance.taskTimeout * 60 // Convert to seconds
      };

      this.log('info', 'Despachando task para OpenHands', {
        task_id: task.id,
        agent: task.agent,
        specialties: task.specialties
      });

      const response = await this.makeOpenHandsRequest('/api/tasks', 'POST', requestData);
      
      this.log('info', 'Task despachada com sucesso', {
        task_id: task.id,
        openhands_task_id: response.task_id,
        agent: task.agent
      });

      return {
        success: true,
        openhands_task_id: response.task_id,
        started_at: new Date().toISOString()
      };
      
    } catch (error) {
      this.log('error', 'Erro ao despachar task para OpenHands', {
        task_id: task.id,
        error: error.message
      });
      
      return {
        success: false,
        error: error.message,
        failed_at: new Date().toISOString()
      };
    }
  }

  // Verifica status de task no OpenHands
  async checkOpenHandsStatus(openhandsTaskId) {
    try {
      // Modo simulação
      if (config.openhands.simulation || openhandsTaskId.startsWith('sim_')) {
        // Simula conclusão após tempo aleatório
        const delay = Math.random() * 10000 + 5000; // 5-15 segundos
        await new Promise(resolve => setTimeout(resolve, delay));

        return {
          status: 'completed',
          result: `Task simulada concluída com sucesso pelo agente.\n\nMudanças implementadas:\n- Feature X implementada\n- Testes criados e passando\n- Documentação atualizada\n\nDeploy em HMG aprovado.`,
          error: null,
          completed_at: new Date().toISOString(),
          logs: [
            'Iniciando execução da task...',
            'Analisando requisitos...',
            'Implementando solução...',
            'Rodando testes...',
            'Testes passando!',
            'Preparando deploy...',
            'Task concluída com sucesso!'
          ],
          simulated: true
        };
      }

      const response = await this.makeOpenHandsRequest(`/api/tasks/${openhandsTaskId}`);
      
      return {
        status: response.status,
        result: response.result,
        error: response.error,
        completed_at: response.completed_at,
        logs: response.logs || []
      };
    } catch (error) {
      this.log('error', 'Erro ao verificar status no OpenHands', {
        openhands_task_id: openhandsTaskId,
        error: error.message
      });
      
      return {
        status: 'error',
        error: error.message
      };
    }
  }

  // Adiciona comentário no ClickUp sobre progresso
  async addProgressComment(taskId, message, status = 'progress') {
    try {
      const timestamp = new Date().toLocaleString('pt-BR');
      const comment = `🤖 **Progresso da Task**

**Status**: ${status}
**Atualizado em**: ${timestamp}

${message}

---

*Comentário automático do Task Consumer.*`;

      const https = require('https');
      const clickupRequest = (endpoint, method, data) => {
        return new Promise((resolve, reject) => {
          const url = `https://api.clickup.com/api/v2${endpoint}`;
          const options = {
            method,
            headers: {
              'Authorization': config.clickup.apiToken,
              'Content-Type': 'application/json'
            }
          };

          const req = https.request(url, options, (res) => {
            let body = '';
            res.on('data', chunk => body += chunk);
            res.on('end', () => {
              try {
                const response = JSON.parse(body);
                if (res.statusCode >= 200 && res.statusCode < 300) {
                  resolve(response);
                } else {
                  reject(new Error(`ClickUp API Error ${res.statusCode}`));
                }
              } catch (e) {
                reject(new Error(`Invalid JSON`));
              }
            });
          });

          req.on('error', reject);
          if (data) req.write(JSON.stringify(data));
          req.end();
        });
      };

      await clickupRequest(`/task/${taskId}/comment`, 'POST', {
        comment_text: comment
      });
      
      this.log('info', 'Comentário de progresso adicionado', { task_id: taskId });
    } catch (error) {
      this.log('error', 'Erro ao adicionar comentário de progresso', {
        task_id: taskId,
        error: error.message
      });
    }
  }

  // Processa uma task da fila
  async processTask() {
    try {
      // Pega task da fila (blocking pop com timeout)
      const result = await this.redis.brpop(config.redis.queues.tasks, 10);
      
      if (!result) {
        return; // Timeout sem tasks
      }
      
      const taskData = JSON.parse(result[1]);
      this.log('info', 'Task recebida da fila', {
        task_id: taskData.id,
        agent: taskData.agent
      });

      // Adiciona na lista de tasks ativas
      this.activeTasks.set(taskData.id, {
        ...taskData,
        started_at: new Date().toISOString()
      });

      // Adiciona comentário inicial
      await this.addProgressComment(
        taskData.clickup_id,
        `Task iniciada pelo agente **${taskData.agent}**.\n\nEspecialidades: ${taskData.specialties.join(', ')}\n\nPrioridade: ${taskData.priority}`,
        'started'
      );

      // Despacha para OpenHands
      const dispatchResult = await this.dispatchToOpenHands(taskData);
      
      if (!dispatchResult.success) {
        throw new Error(`Falha no despacho: ${dispatchResult.error}`);
      }

      // Monitora progresso
      await this.monitorTaskProgress(taskData, dispatchResult.openhands_task_id);
      
    } catch (error) {
      this.log('error', 'Erro ao processar task', { error: error.message });
    }
  }

  // Monitora progresso da task no OpenHands
  async monitorTaskProgress(task, openhandsTaskId) {
    const checkInterval = 30000; // 30 segundos
    const maxChecks = (config.performance.taskTimeout * 60) / checkInterval;
    let checks = 0;

    const check = async () => {
      try {
        checks++;
        
        const status = await this.checkOpenHandsStatus(openhandsTaskId);
        
        this.log('info', 'Status da task verificado', {
          task_id: task.id,
          openhands_task_id: openhandsTaskId,
          status: status.status,
          checks: checks
        });

        if (status.status === 'completed') {
          // Task concluída com sucesso
          await this.handleTaskCompletion(task, status);
          this.activeTasks.delete(task.id);
          return;
        }
        
        if (status.status === 'failed' || status.status === 'error') {
          // Task falhou
          await this.handleTaskFailure(task, status);
          this.activeTasks.delete(task.id);
          return;
        }

        if (status.status === 'running' && checks % 4 === 0) {
          // A cada 2 minutos, adiciona comentário de progresso
          await this.addProgressComment(
            task.clickup_id,
            `Task em andamento há ${Math.floor(checks * checkInterval / 60000)} minutos.\n\nAgente: ${task.agent}\n\nStatus: ${status.status}`,
            'running'
          );
        }

        if (checks < maxChecks) {
          // Continua monitorando
          setTimeout(check, checkInterval);
        } else {
          // Timeout
          await this.handleTaskTimeout(task);
          this.activeTasks.delete(task.id);
        }

      } catch (error) {
        this.log('error', 'Erro no monitoramento', {
          task_id: task.id,
          error: error.message
        });
        
        await this.handleTaskFailure(task, { error: error.message });
        this.activeTasks.delete(task.id);
      }
    };

    // Inicia monitoramento
    setTimeout(check, checkInterval);
  }

  // Handle task completion
  async handleTaskCompletion(task, status) {
    this.log('info', 'Task concluída com sucesso', {
      task_id: task.id,
      agent: task.agent
    });

    // Adiciona comentário de conclusão
    await this.addProgressComment(
      task.clickup_id,
      `✅ **Task concluída com sucesso!**

**Agente**: ${task.agent}
**Concluída em**: ${new Date().toLocaleString('pt-BR')}

**Resultado**:
${status.result || 'Task executada com sucesso.'}

**Próximos passos**:
1. Deploy automático em HMG será iniciado
2. Testes de validação serão executados
3. Aguardando aprovação para PROD

---

*Parabéns ao agente ${task.agent}!*`,
      'completed'
    );

    // Enfileira para deploy em HMG
    const deployPayload = {
      task_id: task.id,
      clickup_id: task.clickup_id,
      agent: task.agent,
      environment: 'hmg',
      status: status,
      created_at: new Date().toISOString()
    };

    await this.redis.lpush(config.redis.queues.deployments, JSON.stringify(deployPayload));
    
    this.log('info', 'Task enfileirada para deploy', {
      task_id: task.id,
      environment: 'hmg'
    });
  }

  // Handle task failure
  async handleTaskFailure(task, status) {
    this.log('error', 'Task falhou', {
      task_id: task.id,
      error: status.error
    });

    await this.addProgressComment(
      task.clickup_id,
      `❌ **Task falhou**

**Agente**: ${task.agent}
**Falha em**: ${new Date().toLocaleString('pt-BR')}

**Erro**:
${status.error || 'Erro desconhecido.'}

**Ação necessária**: Revisar e reprocessar manualmente.

---

*Task retornou para a fila com prioridade alta.*`,
      'failed'
    );

    // Re-enfileira com prioridade alta
    task.attempts = (task.attempts || 0) + 1;
    task.priority = 'high';
    
    if (task.attempts < task.max_attempts) {
      await this.redis.lpush(config.redis.queues.tasks, JSON.stringify(task));
      this.log('info', 'Task re-enfileirada para retry', {
        task_id: task.id,
        attempts: task.attempts
      });
    } else {
      this.log('error', 'Task atingiu máximo de tentativas', {
        task_id: task.id,
        attempts: task.attempts
      });
    }
  }

  // Handle task timeout
  async handleTaskTimeout(task) {
    this.log('error', 'Task timeout', {
      task_id: task.id,
      timeout: config.performance.taskTimeout
    });

    await this.addProgressComment(
      task.clickup_id,
      `⏰ **Task expirou por timeout**

**Agente**: ${task.agent}
**Timeout em**: ${new Date().toLocaleString('pt-BR')}
**Tempo limite**: ${config.performance.taskTimeout} minutos

**Ação necessária**: Verificar se o agente está travado e reprocessar.

---

*Task retornou para análise manual.*`,
      'timeout'
    );
  }

  // Inicia o consumer
  async start() {
    if (this.running) {
      this.log('warn', 'Consumer já está rodando');
      return;
    }
    
    this.running = true;
    this.log('info', 'Task Consumer iniciado', {
      queue_interval: config.performance.queueProcessingInterval,
      max_concurrent: config.performance.maxConcurrentTasks
    });
    
    // Loop principal
    const run = async () => {
      if (!this.running) return;
      
      // Verifica se pode processar mais tasks
      if (this.activeTasks.size < config.performance.maxConcurrentTasks) {
        await this.processTask();
      }
      
      // Agenda próxima execução
      setTimeout(run, config.performance.queueProcessingInterval);
    };
    
    // Inicia loop
    run();
  }

  // Para o consumer
  stop() {
    this.running = false;
    this.log('info', 'Task Consumer parado');
  }

  // Status do consumer
  async getStatus() {
    const queueLength = await this.redis.llen(config.redis.queues.tasks);
    const deploymentQueueLength = await this.redis.llen(config.redis.queues.deployments);
    
    return {
      running: this.running,
      active_tasks: this.activeTasks.size,
      queue_length: queueLength,
      deployment_queue_length: deploymentQueueLength,
      active_tasks_detail: Array.from(this.activeTasks.entries()).map(([id, task]) => ({
        id,
        agent: task.agent,
        started_at: task.started_at
      }))
    };
  }
}

// CLI Interface
async function main() {
  const command = process.argv[2];
  const consumer = new TaskConsumer();
  
  switch (command) {
    case 'start':
      await consumer.start();
      break;
      
    case 'stop':
      consumer.stop();
      break;
      
    case 'status':
      const status = await consumer.getStatus();
      console.log(JSON.stringify(status, null, 2));
      break;
      
    default:
      console.log(`
Uso:
  node consumer.js start   # Inicia consumer
  node consumer.js stop    # Para consumer
  node consumer.js status  # Mostra status

Variáveis de ambiente necessárias:
  OPENHANDS_URL       - URL da API do OpenHands
  OPENHANDS_TOKEN     - Token da API do OpenHands
  REDIS_HOST          - Host do Redis
  REDIS_PORT          - Porta do Redis
      `);
  }
}

if (require.main === module) {
  main().catch(console.error);
}

module.exports = TaskConsumer;