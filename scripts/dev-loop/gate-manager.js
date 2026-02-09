#!/usr/bin/env node

/**
 * Gate Manager - Decisões humanas via Telegram
 * 
 * Gerencia gates que precisam de aprovação humana,
 * envia notificações via Telegram e processa respostas
 */

const Redis = require('ioredis');
const https = require('https');
const fs = require('fs');
const path = require('path');
const config = require('./config');

class GateManager {
  constructor() {
    this.redis = new Redis(config.redis);
    this.running = false;
    this.activeGates = new Map();
    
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
      component: 'gate-manager',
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

  // Envia mensagem via Telegram
  async sendTelegramMessage(message, buttons = []) {
    try {
      const url = `https://api.telegram.org/bot${config.telegram.botToken}/sendMessage`;
      
      const payload = {
        chat_id: config.telegram.chatId,
        text: message,
        parse_mode: 'Markdown',
        disable_web_page_preview: true
      };

      // Adiciona inline keyboard se houver botões
      if (buttons.length > 0) {
        payload.reply_markup = {
          inline_keyboard: buttons
        };
      }

      const response = await this.makeTelegramRequest(url, 'POST', payload);
      
      this.log('info', 'Mensagem Telegram enviada', {
        message_id: response.result.message_id
      });

      return response.result;
    } catch (error) {
      this.log('error', 'Erro ao enviar mensagem Telegram', {
        error: error.message
      });
      return null;
    }
  }

  // Faz requisição para API Telegram
  async makeTelegramRequest(url, method = 'GET', data = null) {
    return new Promise((resolve, reject) => {
      const options = {
        method,
        headers: {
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
              reject(new Error(`Telegram API Error ${res.statusCode}: ${body}`));
            }
          } catch (e) {
            reject(new Error(`Invalid JSON: ${body}`));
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

  // Adiciona comentário no ClickUp sobre gate
  async addGateComment(taskId, message, gateType) {
    try {
      const timestamp = new Date().toLocaleString('pt-BR');
      const comment = `🚦 **Gate Humano**

**Tipo**: ${gateType}
**Status**: Aguardando decisão
**Atualizado em**: ${timestamp}

${message}

---

*Notificação enviada via Telegram para decisão.*`;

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
      
      this.log('info', 'Comentário de gate adicionado', { task_id: taskId });
    } catch (error) {
      this.log('error', 'Erro ao adicionar comentário de gate', {
        task_id: taskId,
        error: error.message
      });
    }
  }

  // Processa gate de triagem
  async processTriageGate(task) {
    const message = `🔍 **GATE DE TRIAGEM**

**Task**: ${task.title}
**ID**: ${task.task_id}
**Agente**: ${task.agent}

**Descrição**:
${task.description ? task.description.substring(0, 300) + '...' : 'Sem descrição'}

**Análise IA**:
- Complexidade: ${task.complexity || 'Média'}
- Especialidades: ${task.specialties?.join(', ') || 'N/A'}
- Estimativa: ${task.estimate || 'Não estimada'}

**Decisão necessária**:
- Entrar no sprint?
- Dividir em tasks menores?
- Adiar para depois?
- Descartar?

**URL**: ${task.url}`;

    const buttons = [
      [
        { text: '✅ Aprovar Sprint', callback_data: `approve_sprint_${task.task_id}` },
        { text: '✂️ Dividir Task', callback_data: `split_${task.task_id}` }
      ],
      [
        { text: '⏰ Adiar', callback_data: `defer_${task.task_id}` },
        { text: '❌ Descartar', callback_data: `reject_${task.task_id}` }
      ]
    ];

    // Envia para Telegram
    const telegramMessage = await this.sendTelegramMessage(message, buttons);
    
    if (telegramMessage) {
      // Adiciona ao cache de gates ativos
      this.activeGates.set(task.task_id, {
        ...task,
        gate_type: 'triage',
        telegram_message_id: telegramMessage.message_id,
        created_at: new Date().toISOString(),
        timeout: config.gates.timeout.triage * 60 * 1000 // Convert to ms
      });

      // Adiciona comentário no ClickUp
      await this.addGateComment(
        task.clickup_id,
        `Task enviada para gate de triagem.\n\nMensagem Telegram: #${telegramMessage.message_id}`,
        'Triagem'
      );

      this.log('info', 'Gate de triagem criado', {
        task_id: task.task_id,
        telegram_message_id: telegramMessage.message_id
      });
    }
  }

  // Processa gate de review
  async processReviewGate(task) {
    const message = `👁️ **GATE DE REVIEW**

**Task**: ${task.title}
**ID**: ${task.task_id}
**Agente**: ${task.agent}

**Resultado da execução**:
${task.status?.result || 'Task executada com sucesso.'}

**Mudanças implementadas**:
${task.changes || 'Verificar commits e Pull Request.'}

**Decisão necessária**:
- Aprovar implementação?
- Solicitar correções?
- Rejeitar e refazer?

**URL**: ${task.url}`;

    const buttons = [
      [
        { text: '✅ Aprovar', callback_data: `approve_review_${task.task_id}` },
        { text: '🔧 Corrigir', callback_data: `fix_${task.task_id}` }
      ],
      [
        { text: '❌ Rejeitar', callback_data: `reject_review_${task.task_id}` },
        { text: '📋 Detalhes', callback_data: `details_${task.task_id}` }
      ]
    ];

    const telegramMessage = await this.sendTelegramMessage(message, buttons);
    
    if (telegramMessage) {
      this.activeGates.set(task.task_id, {
        ...task,
        gate_type: 'review',
        telegram_message_id: telegramMessage.message_id,
        created_at: new Date().toISOString(),
        timeout: config.gates.timeout.review * 60 * 1000
      });

      await this.addGateComment(
        task.clickup_id,
        `Task enviada para gate de review.\n\nMensagem Telegram: #${telegramMessage.message_id}`,
        'Review'
      );

      this.log('info', 'Gate de review criado', {
        task_id: task.task_id,
        telegram_message_id: telegramMessage.message_id
      });
    }
  }

  // Processa gate de QA/HMG
  async processQAGate(task) {
    const message = `🧪 **GATE DE QA/HMG**

**Task**: ${task.title}
**ID**: ${task.task_id}
**Agente**: ${task.agent}

**Deploy em HMG**: ✅ Concluído
**URL para teste**: ${config.deployment.environments.hmg.url}

**Checklist de validação**:
- [ ] Funcionalidade implementada corretamente?
- [ ] Interface responsiva e acessível?
- [ ] Testes automatizados passando?
- [ ] Performance aceitável?
- [ ] Logs sem erros?

**Decisão necessária**:
- Aprovar para PROD?
- Solicitar ajustes?
- Manter em HMG para mais testes?

**URL Task**: ${task.url}`;

    const buttons = [
      [
        { text: '✅ Aprovar PROD', callback_data: `approve_prod_${task.task_id}` },
        { text: '🔧 Ajustar HMG', callback_data: `fix_hmg_${task.task_id}` }
      ],
      [
        { text: '⏰ Manter HMG', callback_data: `keep_hmg_${task.task_id}` },
        { text: '🧪 Testar Agora', callback_data: `test_hmg_${task.task_id}` }
      ]
    ];

    const telegramMessage = await this.sendTelegramMessage(message, buttons);
    
    if (telegramMessage) {
      this.activeGates.set(task.task_id, {
        ...task,
        gate_type: 'qa',
        telegram_message_id: telegramMessage.message_id,
        created_at: new Date().toISOString(),
        timeout: config.gates.timeout.qa * 60 * 1000
      });

      await this.addGateComment(
        task.clickup_id,
        `Task enviada para gate de QA/HMG.\n\nTeste em: ${config.deployment.environments.hmg.url}\n\nMensagem Telegram: #${telegramMessage.message_id}`,
        'QA/HMG'
      );

      this.log('info', 'Gate de QA criado', {
        task_id: task.task_id,
        telegram_message_id: telegramMessage.message_id
      });
    }
  }

  // Processa gate da fila
  async processGate() {
    try {
      // Pega gate da fila
      const result = await this.redis.brpop(config.redis.queues.gates, 10);
      
      if (!result) {
        return; // Timeout sem gates
      }
      
      const gateData = JSON.parse(result[1]);
      
      this.log('info', 'Gate recebido da fila', {
        task_id: gateData.task_id,
        gate_type: gateData.gate_type || 'triage'
      });

      // Processa baseado no tipo
      switch (gateData.gate_type || gateData.environment) {
        case 'triage':
        case 'backlog':
          await this.processTriageGate(gateData);
          break;
          
        case 'review':
          await this.processReviewGate(gateData);
          break;
          
        case 'qa':
        case 'hmg':
          await this.processQAGate(gateData);
          break;
          
        default:
          this.log('warn', 'Tipo de gate não reconhecido', {
            task_id: gateData.task_id,
            gate_type: gateData.gate_type
          });
      }

    } catch (error) {
      this.log('error', 'Erro ao processar gate', { error: error.message });
    }
  }

  // Processa callback do Telegram (resposta do usuário)
  async processTelegramCallback(callbackData) {
    try {
      const [action, taskId] = callbackData.split('_');
      const gate = this.activeGates.get(taskId);
      
      if (!gate) {
        this.log('warn', 'Gate não encontrado para callback', {
          task_id: taskId,
          callback_data: callbackData
        });
        return;
      }

      this.log('info', 'Processando callback Telegram', {
        task_id: taskId,
        action: action,
        gate_type: gate.gate_type
      });

      // Processa baseado na ação
      let result;
      switch (action) {
        case 'approve':
        case 'approvesprint':
          result = await this.handleApprove(taskId, gate);
          break;
          
        case 'reject':
        case 'rejectreview':
          result = await this.handleReject(taskId, gate);
          break;
          
        case 'split':
          result = await this.handleSplit(taskId, gate);
          break;
          
        case 'defer':
          result = await this.handleDefer(taskId, gate);
          break;
          
        case 'fix':
        case 'fixhmg':
          result = await this.handleFix(taskId, gate);
          break;
          
        case 'approveprod':
          result = await this.handleApproveProd(taskId, gate);
          break;
          
        case 'keephmg':
          result = await this.handleKeepHMG(taskId, gate);
          break;
          
        default:
          this.log('warn', 'Ação não reconhecida', {
            task_id: taskId,
            action: action
          });
          return;
      }

      // Remove gate dos ativos
      this.activeGates.delete(taskId);

      // Adiciona comentário no ClickUp sobre a decisão
      await this.addGateComment(
        gate.clickup_id,
        `Decisão tomada: ${result.message}\n\nDecidido em: ${new Date().toLocaleString('pt-BR')}`,
        `Decisão - ${action}`
      );

    } catch (error) {
      this.log('error', 'Erro ao processar callback', {
        callback_data: callbackData,
        error: error.message
      });
    }
  }

  // Handle aprovação
  async handleApprove(taskId, gate) {
    this.log('info', 'Gate aprovado', { task_id: taskId });

    // Move task para próxima fila
    if (gate.gate_type === 'triage') {
      // Enfileira para desenvolvimento
      const taskPayload = {
        id: taskId,
        clickup_id: gate.clickup_id,
        title: gate.title,
        description: gate.description,
        status: 'sprint ready',
        agent: gate.agent,
        specialties: gate.specialties,
        approved_at: new Date().toISOString()
      };

      await this.redis.lpush(config.redis.queues.tasks, JSON.stringify(taskPayload));
    }

    // Envia confirmação via Telegram
    await this.sendTelegramMessage(
      `✅ **Gate Aprovado**\n\nTask ${taskId} aprovada e movida para próxima fase.`
    );

    return {
      success: true,
      message: 'Aprovado e movido para próxima fase'
    };
  }

  // Handle rejeição
  async handleReject(taskId, gate) {
    this.log('info', 'Gate rejeitado', { task_id: taskId });

    // Move task para backlog com prioridade baixa
    await this.addGateComment(
      gate.clickup_id,
      'Task rejeitada. Movida para backlog com prioridade baixa.',
      'Rejeitado'
    );

    await this.sendTelegramMessage(
      `❌ **Gate Rejeitado**\n\nTask ${taskId} rejeitada e movida para backlog.`
    );

    return {
      success: true,
      message: 'Rejeitado e movido para backlog'
    };
  }

  // Handle divisão de task
  async handleSplit(taskId, gate) {
    this.log('info', 'Task marcada para divisão', { task_id: taskId });

    await this.addGateComment(
      gate.clickup_id,
      'Task marcada para divisão. Por favor, divida em tasks menores.',
      'Dividir'
    );

    await this.sendTelegramMessage(
      `✂️ **Task para Dividir**\n\nTask ${taskId} marcada para divisão em tasks menores.`
    );

    return {
      success: true,
      message: 'Marcada para divisão'
    };
  }

  // Handle adiamento
  async handleDefer(taskId, gate) {
    this.log('info', 'Task adiada', { task_id: taskId });

    await this.addGateComment(
      gate.clickup_id,
      'Task adiada. Será reconsiderada em futuro próximo.',
      'Adiado'
    );

    await this.sendTelegramMessage(
      `⏰ **Task Adiada**\n\nTask ${taskId} adiada para reconsideração futura.`
    );

    return {
      success: true,
      message: 'Adiada para reconsideração futura'
    };
  }

  // Handle correção
  async handleFix(taskId, gate) {
    this.log('info', 'Task retornada para correção', { task_id: taskId });

    // Re-enfileira com prioridade alta
    const taskPayload = {
      id: taskId,
      clickup_id: gate.clickup_id,
      title: gate.title,
      description: gate.description,
      status: 'em dev',
      agent: gate.agent,
      specialties: gate.specialties,
      priority: 'high',
      fix_requested: true,
      fix_requested_at: new Date().toISOString()
    };

    await this.redis.lpush(config.redis.queues.tasks, JSON.stringify(taskPayload));

    await this.sendTelegramMessage(
      `🔧 **Task para Corrigir**\n\nTask ${taskId} retornada para correção com prioridade alta.`
    );

    return {
      success: true,
      message: 'Retornada para correção com prioridade alta'
    };
  }

  // Handle aprovação PROD
  async handleApproveProd(taskId, gate) {
    this.log('info', 'Deploy em PROD aprovado', { task_id: taskId });

    // Enfileira deploy em PROD
    const prodDeployment = {
      task_id: taskId,
      clickup_id: gate.clickup_id,
      agent: gate.agent,
      environment: 'prod',
      approved: true,
      approved_at: new Date().toISOString()
    };

    await this.redis.lpush(config.redis.queues.deployments, JSON.stringify(prodDeployment));

    await this.sendTelegramMessage(
      `🚀 **Deploy PROD Aprovado**\n\nTask ${taskId} aprovada para deploy em produção.`
    );

    return {
      success: true,
      message: 'Aprovado para deploy em produção'
    };
  }

  // Handle manter em HMG
  async handleKeepHMG(taskId, gate) {
    this.log('info', 'Task mantida em HMG', { task_id: taskId });

    await this.addGateComment(
      gate.clickup_id,
      'Task mantida em HMG para mais testes e validação.',
      'Mantido HMG'
    );

    await this.sendTelegramMessage(
      `⏰ **Task Mantida em HMG**\n\nTask ${taskId} mantida em homologação para mais testes.`
    );

    return {
      success: true,
      message: 'Mantida em HMG para mais testes'
    };
  }

  // Verifica timeouts dos gates
  async checkTimeouts() {
    const now = Date.now();
    const expiredGates = [];

    for (const [taskId, gate] of this.activeGates.entries()) {
      const elapsed = now - new Date(gate.created_at).getTime();
      
      if (elapsed > gate.timeout) {
        expiredGates.push({ taskId, gate });
      }
    }

    for (const { taskId, gate } of expiredGates) {
      this.log('warn', 'Gate expirou por timeout', {
        task_id: taskId,
        gate_type: gate.gate_type,
        timeout_minutes: gate.timeout / (60 * 1000)
      });

      // Remove gate e adiciona comentário
      this.activeGates.delete(taskId);
      
      await this.addGateComment(
        gate.clickup_id,
        `Gate expirou por timeout (${gate.timeout / (60 * 1000)} minutos).\n\nAção manual necessária.`,
        'Timeout'
      );

      await this.sendTelegramMessage(
        `⏰ **Gate Expirou**\n\nGate da task ${taskId} expirou por timeout. Ação manual necessária.`
      );
    }
  }

  // Inicia o gate manager
  async start() {
    if (this.running) {
      this.log('warn', 'Gate Manager já está rodando');
      return;
    }
    
    this.running = true;
    this.log('info', 'Gate Manager iniciado', {
      telegram_bot: config.telegram.botToken ? 'Configurado' : 'Não configurado',
      gates_enabled: config.gates.requireApproval
    });
    
    // Loop principal para processar gates
    const processGates = async () => {
      if (!this.running) return;
      
      await this.processGate();
      setTimeout(processGates, config.performance.queueProcessingInterval);
    };

    // Loop para verificar timeouts
    const checkTimeouts = async () => {
      if (!this.running) return;
      
      await this.checkTimeouts();
      setTimeout(checkTimeouts, 60000); // Verifica a cada minuto
    };

    // Inicia loops
    processGates();
    checkTimeouts();
  }

  // Para o gate manager
  stop() {
    this.running = false;
    this.log('info', 'Gate Manager parado');
  }

  // Status do gate manager
  async getStatus() {
    const gatesLength = await this.redis.llen(config.redis.queues.gates);
    
    return {
      running: this.running,
      active_gates: this.activeGates.size,
      queue_length: gatesLength,
      telegram_configured: !!config.telegram.botToken,
      active_gates_detail: Array.from(this.activeGates.entries()).map(([id, gate]) => ({
        task_id: id,
        gate_type: gate.gate_type,
        created_at: gate.created_at,
        telegram_message_id: gate.telegram_message_id
      }))
    };
  }

  // Processa callback manual (para integração externa)
  async processCallback(callbackData) {
    return await this.processTelegramCallback(callbackData);
  }
}

// CLI Interface
async function main() {
  const command = process.argv[2];
  const gateManager = new GateManager();
  
  switch (command) {
    case 'start':
      await gateManager.start();
      break;
      
    case 'stop':
      gateManager.stop();
      break;
      
    case 'status':
      const status = await gateManager.getStatus();
      console.log(JSON.stringify(status, null, 2));
      break;
      
    case 'callback':
      const callbackData = process.argv[3];
      if (!callbackData) {
        console.error('Callback data é obrigatório');
        process.exit(1);
      }
      
      const result = await gateManager.processCallback(callbackData);
      console.log(JSON.stringify(result, null, 2));
      break;
      
    default:
      console.log(`
Uso:
  node gate-manager.js start                    # Inicia gate manager
  node gate-manager.js stop                     # Para gate manager
  node gate-manager.js status                   # Mostra status
  node gate-manager.js callback <callback_data> # Processa callback manual

Exemplo de callback:
  approve_sprint_12345
  reject_review_12345
  split_12345
      `);
  }
}

if (require.main === module) {
  main().catch(console.error);
}

module.exports = GateManager;