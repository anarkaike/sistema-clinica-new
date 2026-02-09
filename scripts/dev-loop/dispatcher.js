#!/usr/bin/env node

/**
 * Task Dispatcher - ClickUp → Redis Queue
 * 
 * Faz polling no ClickUp, identifica tasks prontas e enfileira
 * para processamento pelos agentes OpenHands
 */

const https = require('https');
const Redis = require('ioredis');
const fs = require('fs');
const path = require('path');
const config = require('./config');

class TaskDispatcher {
  constructor() {
    this.redis = new Redis(config.redis);
    this.clickupTasks = new Map(); // Cache de tasks
    this.lastSync = null;
    this.running = false;
    
    // Garante que diretórios de log existam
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
      component: 'dispatcher',
      message,
      data
    };
    
    console.log(`[${timestamp}] ${level.toUpperCase()}: ${message}`, data);
    
    // Salva em arquivo
    try {
      const logLine = JSON.stringify(logEntry) + '\n';
      fs.appendFileSync(config.logging.file, logLine);
    } catch (error) {
      console.error('Erro ao salvar log:', error.message);
    }
  }

  // Faz requisição para API ClickUp
  async makeClickUpRequest(endpoint, method = 'GET', data = null) {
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
              reject(new Error(`ClickUp API Error ${res.statusCode}: ${response.err || body}`));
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

  // Busca tasks do ClickUp
  async fetchClickUpTasks() {
    try {
      const response = await this.makeClickUpRequest(`/list/${config.clickup.listId}/task`);
      const tasks = response.tasks || [];
      
      this.log('info', `Buscadas ${tasks.length} tasks do ClickUp`);
      return tasks;
    } catch (error) {
      this.log('error', 'Erro ao buscar tasks do ClickUp', { error: error.message });
      return [];
    }
  }

  // Analisa task e determina se deve ser processada
  shouldProcessTask(clickupTask) {
    const status = clickupTask.status?.status?.toLowerCase() || '';
    
    // Tasks que podem ser processadas automaticamente
    const processableStatuses = ['sprint ready', 'em dev', 'backlog'];
    
    // Ignorar tasks já concluídas ou em gates humanos
    const ignoredStatuses = ['done', 'completed', 'triagem', 'review', 'qa/hmg'];
    
    // Verificar se já está sendo processada
    const taskId = clickupTask.id;
    const isAlreadyQueued = this.clickupTasks.has(taskId);
    
    return (
      processableStatuses.includes(status) &&
      !ignoredStatuses.includes(status) &&
      !isAlreadyQueued &&
      clickupTask.name && clickupTask.name.trim()
    );
  }

  // Analisa conteúdo da task para determinar especialidade
  analyzeTaskSpecialties(task) {
    const content = (task.description || '').toLowerCase();
    const title = (task.name || '').toLowerCase();
    const fullText = `${title} ${content}`;
    
    const specialties = [];
    
    // Padrões para detectar especialidades
    const patterns = {
      'vue': /vue|componente|frontend|ui|interface|blade|tailwind|css/i,
      'laravel': /laravel|php|backend|controller|model|migration|route/i,
      'architecture': /arquitetura|padrão|design|structure|refactor/i,
      'testing': /test|teste|spec|e2e|unit|phpunit|cypress/i,
      'debugging': /bug|erro|debug|issue|problem|fix|corrigir/i,
      'i18n': /i18n|tradução|translation|locale|lang/i,
      'documentation': /doc|documentação|readme|guide|manual/i,
      'integration': /integrar|api|webhook|sync|conectar/i,
      'security': /segurança|security|auth|csrf|xss|injection|vulnerab/i,
      'devops': /deploy|ci|cd|pipeline|docker|container|nginx|server/i,
      'database': /database|banco|postgres|sql|migration|query|index/i,
      'performance': /performance|lento|slow|otimiz|cache|redis|memory/i,
      'ux': /ux|usabilidade|acessibilidade|responsiv|animação|css/i
    };
    
    for (const [specialty, pattern] of Object.entries(patterns)) {
      if (pattern.test(fullText)) {
        specialties.push(specialty);
      }
    }
    
    // Se não detectou nada, assume fullstack
    if (specialties.length === 0) {
      specialties.push('vue', 'laravel');
    }
    
    return specialties;
  }

  // Encontra o melhor agente para a task
  findBestAgent(specialties) {
    let bestAgent = null;
    let bestScore = -1;
    
    for (const [agentName, agentSpecialties] of Object.entries(config.openhands.agents)) {
      let score = 0;
      
      // Calcula score baseado na especialidade
      for (const specialty of specialties) {
        if (agentSpecialties.includes(specialty)) {
          score += 2; // +2 para especialidade direta
        }
      }
      
      if (score > bestScore) {
        bestScore = score;
        bestAgent = agentName;
      }
    }
    
    return bestAgent || 'AI-PHOENIX'; // Default fallback
  }

  // Cria payload para a fila Redis
  createTaskPayload(clickupTask) {
    const specialties = this.analyzeTaskSpecialties(clickupTask);
    const agent = this.findBestAgent(specialties);
    
    return {
      id: clickupTask.id,
      clickup_id: clickupTask.id,
      title: clickupTask.name,
      description: clickupTask.description || '',
      status: clickupTask.status?.status || 'backlog',
      priority: clickupTask.priority?.priority || 'normal',
      specialties,
      agent,
      created_at: clickupTask.date_created,
      due_date: clickupTask.due_date,
      url: clickupTask.url,
      tags: clickupTask.tags || [],
      assignees: clickupTask.assignees || [],
      custom_fields: clickupTask.custom_fields || [],
      
      // Metadados do dispatcher
      dispatched_at: new Date().toISOString(),
      dispatcher_version: '1.0.0',
      attempts: 0,
      max_attempts: 3
    };
  }

  // Enfileira task no Redis
  async enqueueTask(payload) {
    try {
      const queueData = JSON.stringify(payload);
      await this.redis.lpush(config.redis.queues.tasks, queueData);
      
      this.log('info', 'Task enfileirada com sucesso', {
        task_id: payload.id,
        agent: payload.agent,
        specialties: payload.specialties
      });
      
      return true;
    } catch (error) {
      this.log('error', 'Erro ao enfileirar task', {
        task_id: payload.id,
        error: error.message
      });
      return false;
    }
  }

  // Processa um ciclo de dispatch
  async processDispatchCycle() {
    this.log('info', 'Iniciando ciclo de dispatch');
    
    try {
      // Busca tasks do ClickUp
      const clickupTasks = await this.fetchClickUpTasks();
      
      let processedCount = 0;
      let enqueuedCount = 0;
      
      for (const clickupTask of clickupTasks) {
        processedCount++;
        
        if (this.shouldProcessTask(clickupTask)) {
          const payload = this.createTaskPayload(clickupTask);
          const success = await this.enqueueTask(payload);
          
          if (success) {
            enqueuedCount++;
            this.clickupTasks.set(clickupTask.id, payload);
            
            // Adiciona comentário no ClickUp sobre o dispatch
            await this.addDispatchComment(clickupTask.id, payload);
          }
        }
      }
      
      this.lastSync = new Date().toISOString();
      
      this.log('info', 'Ciclo de dispatch concluído', {
        tasks_analisadas: processedCount,
        tasks_enfileiradas: enqueuedCount,
        total_na_fila: await this.redis.llen(config.redis.queues.tasks)
      });
      
    } catch (error) {
      this.log('error', 'Erro no ciclo de dispatch', { error: error.message });
    }
  }

  // Adiciona comentário de dispatch no ClickUp
  async addDispatchComment(taskId, payload) {
    try {
      const comment = `🤖 **Task despachada para agente IA**

**Agente selecionado**: ${payload.agent}
**Especialidades**: ${payload.specialties.join(', ')}
**Prioridade**: ${payload.priority}
**Despachado em**: ${new Date().toLocaleString('pt-BR')}

---

*Este comentário foi gerado automaticamente pelo Task Dispatcher.*`;

      await this.makeClickUpRequest(`/task/${taskId}/comment`, 'POST', {
        comment_text: comment
      });
      
      this.log('info', 'Comentário de dispatch adicionado', { task_id: taskId });
    } catch (error) {
      this.log('error', 'Erro ao adicionar comentário', {
        task_id: taskId,
        error: error.message
      });
    }
  }

  // Inicia o dispatcher em modo daemon
  async start() {
    if (this.running) {
      this.log('warn', 'Dispatcher já está rodando');
      return;
    }
    
    this.running = true;
    this.log('info', 'Task Dispatcher iniciado', {
      polling_interval: config.performance.clickupPollingInterval,
      clickup_workspace: config.clickup.workspaceId,
      clickup_list: config.clickup.listId
    });
    
    // Processa imediatamente na primeira vez
    await this.processDispatchCycle();
    
    // Configura polling contínuo
    const poll = async () => {
      if (!this.running) return;
      
      try {
        await this.processDispatchCycle();
      } catch (error) {
        this.log('error', 'Erro no polling', { error: error.message });
      }
      
      // Agenda próxima execução
      setTimeout(poll, config.performance.clickupPollingInterval);
    };
    
    // Inicia polling
    setTimeout(poll, config.performance.clickupPollingInterval);
  }

  // Para o dispatcher
  stop() {
    this.running = false;
    this.log('info', 'Task Dispatcher parado');
  }

  // Status do dispatcher
  async getStatus() {
    const queueLength = await this.redis.llen(config.redis.queues.tasks);
    const resultQueueLength = await this.redis.llen(config.redis.queues.results);
    
    return {
      running: this.running,
      last_sync: this.lastSync,
      cached_tasks: this.clickupTasks.size,
      queue_length: queueLength,
      result_queue_length: resultQueueLength,
      config: {
        polling_interval: config.performance.clickupPollingInterval,
        workspace_id: config.clickup.workspaceId,
        list_id: config.clickup.listId
      }
    };
  }
}

// CLI Interface
async function main() {
  const command = process.argv[2];
  const dispatcher = new TaskDispatcher();
  
  switch (command) {
    case 'start':
      await dispatcher.start();
      break;
      
    case 'stop':
      dispatcher.stop();
      break;
      
    case 'status':
      const status = await dispatcher.getStatus();
      console.log(JSON.stringify(status, null, 2));
      break;
      
    case 'once':
      await dispatcher.processDispatchCycle();
      break;
      
    default:
      console.log(`
Uso:
  node dispatcher.js start    # Inicia modo daemon
  node dispatcher.js stop     # Para o daemon
  node dispatcher.js status   # Mostra status atual
  node dispatcher.js once     # Executa um ciclo único

Variáveis de ambiente necessárias:
  CLICKUP_API_TOKEN     - Token da API ClickUp
  CLICKUP_WORKSPACE_ID  - ID do Workspace
  CLICKUP_LIST_ID       - ID da Lista
  REDIS_HOST            - Host do Redis (default: localhost)
  REDIS_PORT            - Porta do Redis (default: 6379)
      `);
  }
}

if (require.main === module) {
  main().catch(console.error);
}

module.exports = TaskDispatcher;