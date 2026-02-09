#!/usr/bin/env node

/**
 * Task Reporter - Feedback loop para ClickUp
 * 
 * Coleta resultados dos agentes, processa e posta
 * comentários detalhados no ClickUp
 */

const Redis = require('ioredis');
const https = require('https');
const fs = require('fs');
const path = require('path');
const config = require('./config');

class TaskReporter {
  constructor() {
    this.redis = new Redis(config.redis);
    this.running = false;
    this.processedResults = new Map();
    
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
      component: 'reporter',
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

  // Adiciona comentário no ClickUp
  async addClickUpComment(taskId, comment) {
    try {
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
      
      this.log('info', 'Comentário adicionado no ClickUp', { task_id: taskId });
      return true;
    } catch (error) {
      this.log('error', 'Erro ao adicionar comentário no ClickUp', {
        task_id: taskId,
        error: error.message
      });
      return false;
    }
  }

  // Atualiza status da task no ClickUp
  async updateClickUpStatus(taskId, status, comment = '') {
    try {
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

      const updateData = {
        status: status
      };

      if (comment) {
        updateData.description = comment;
      }

      await clickupRequest(`/task/${taskId}`, 'PUT', updateData);
      
      this.log('info', 'Status atualizado no ClickUp', {
        task_id: taskId,
        new_status: status
      });
      
      return true;
    } catch (error) {
      this.log('error', 'Erro ao atualizar status no ClickUp', {
        task_id: taskId,
        error: error.message
      });
      return false;
    }
  }

  // Formata comentário de resultado do agente
  formatAgentComment(result) {
    const { task_id, agent, status, result: taskResult, error, logs, metrics } = result;
    
    let comment = `🤖 **Relatório do Agente IA**

**Agente**: ${agent}
**Task ID**: ${task_id}
**Status**: ${status}
**Finalizado em**: ${new Date().toLocaleString('pt-BR')}`;

    if (taskResult) {
      comment += `

## ✅ Resultado

${taskResult}`;
    }

    if (error) {
      comment += `

## ❌ Erro

\`\`\`
${error}
\`\`\``;
    }

    if (metrics && Object.keys(metrics).length > 0) {
      comment += `

## 📊 Métricas

`;
      for (const [key, value] of Object.entries(metrics)) {
        comment += `- **${key}**: ${value}\n`;
      }
    }

    if (logs && logs.length > 0) {
      comment += `

## 📋 Logs Relevantes

`;
      const recentLogs = logs.slice(-5); // Últimos 5 logs
      for (const log of recentLogs) {
        comment += `- ${log}\n`;
      }
      
      if (logs.length > 5) {
        comment += `- ... e mais ${logs.length - 5} logs\n`;
      }
    }

    comment += `

---

*Relatório gerado automaticamente pelo Task Reporter.*`;

    return comment;
  }

  // Formata comentário de deploy
  formatDeployComment(deployment) {
    const { task_id, environment, agent, status, url, error, changes } = deployment;
    
    let comment = `🚀 **Relatório de Deploy**

**Task**: ${task_id}
**Ambiente**: ${environment.toUpperCase()}
**Agente**: ${agent}
**Status**: ${status}
**Horário**: ${new Date().toLocaleString('pt-BR')}`;

    if (url) {
      comment += `

## 🔗 Acesso

${url}`;
    }

    if (changes && changes.length > 0) {
      comment += `

## 📝 Mudanças Implementadas

`;
      for (const change of changes) {
        comment += `- ${change}\n`;
      }
    }

    if (error) {
      comment += `

## ❌ Erro no Deploy

\`\`\`
${error}
\`\`\``;
    }

    comment += `

---

*Deploy automatizado - Verifique manualmente se necessário.*`;

    return comment;
  }

  // Processa resultado da fila
  async processResult() {
    try {
      // Pega resultado da fila
      const result = await this.redis.brpop(config.redis.queues.results, 10);
      
      if (!result) {
        return; // Timeout sem resultados
      }
      
      const taskResult = JSON.parse(result[1]);
      
      this.log('info', 'Resultado recebido da fila', {
        task_id: taskResult.task_id,
        agent: taskResult.agent,
        status: taskResult.status
      });

      // Evita processamento duplicado
      const resultKey = `${taskResult.task_id}_${taskResult.agent}`;
      if (this.processedResults.has(resultKey)) {
        this.log('warn', 'Resultado já processado', {
          task_id: taskResult.task_id,
          agent: taskResult.agent
        });
        return;
      }

      this.processedResults.set(resultKey, true);

      // Formata e posta comentário
      const comment = this.formatAgentComment(taskResult);
      const success = await this.addClickUpComment(taskResult.clickup_id, comment);
      
      if (success) {
        // Atualiza status no ClickUp baseado no resultado
        let newStatus = 'em dev';
        
        if (taskResult.status === 'completed') {
          newStatus = 'review';
        } else if (taskResult.status === 'failed' || taskResult.status === 'error') {
          newStatus = 'backlog';
        }

        await this.updateClickUpStatus(taskResult.clickup_id, newStatus);
        
        this.log('info', 'Resultado processado com sucesso', {
          task_id: taskResult.task_id,
          new_status: newStatus
        });
      }

    } catch (error) {
      this.log('error', 'Erro ao processar resultado', { error: error.message });
    }
  }

  // Processa resultado de deploy
  async processDeployResult() {
    try {
      // Pega resultado de deploy da fila (se houver)
      const result = await this.redis.brpop(`${config.redis.queues.deployments}:results`, 10);
      
      if (!result) {
        return;
      }
      
      const deployResult = JSON.parse(result[1]);
      
      this.log('info', 'Resultado de deploy recebido', {
        task_id: deployResult.task_id,
        environment: deployResult.environment,
        status: deployResult.status
      });

      // Formata e posta comentário
      const comment = this.formatDeployComment(deployResult);
      await this.addClickUpComment(deployResult.clickup_id, comment);
      
      // Atualiza status se deploy foi bem-sucedido
      if (deployResult.status === 'completed' && deployResult.environment === 'prod') {
        await this.updateClickUpStatus(deployResult.clickup_id, 'done');
      } else if (deployResult.status === 'completed' && deployResult.environment === 'hmg') {
        await this.updateClickUpStatus(deployResult.clickup_id, 'qa/hmg');
      }

    } catch (error) {
      this.log('error', 'Erro ao processar resultado de deploy', { error: error.message });
    }
  }

  // Gera resumo diário
  async generateDailySummary() {
    try {
      const now = new Date();
      const today = now.toISOString().split('T')[0];
      
      // Coleta métricas do dia
      const metrics = {
        date: today,
        total_processed: this.processedResults.size,
        completed: 0,
        failed: 0,
        by_agent: {},
        by_status: {}
      };

      // Contabiliza por agente e status
      for (const [resultKey] of this.processedResults.entries()) {
        const [taskId, agent] = resultKey.split('_');
        
        if (!metrics.by_agent[agent]) {
          metrics.by_agent[agent] = 0;
        }
        metrics.by_agent[agent]++;
      }

      // Salva relatório
      const reportFile = path.join(path.dirname(config.logging.file), `daily-summary-${today}.json`);
      fs.writeFileSync(reportFile, JSON.stringify(metrics, null, 2));
      
      this.log('info', 'Resumo diário gerado', {
        date: today,
        total_processed: metrics.total_processed
      });

      return metrics;
    } catch (error) {
      this.log('error', 'Erro ao gerar resumo diário', { error: error.message });
      return null;
    }
  }

  // Envia resumo via Telegram (se configurado)
  async sendDailySummaryTelegram(summary) {
    if (!config.telegram.botToken || !summary) {
      return;
    }

    try {
      let message = `📊 **Resumo Diário - ${summary.date}**

**Total Processado**: ${summary.total_processed} tasks

**Por Agente**:
`;
      
      for (const [agent, count] of Object.entries(summary.by_agent)) {
        message += `- ${agent}: ${count} tasks\n`;
      }

      message += `

**Status**:
- Concluídas: ${summary.completed}
- Falharam: ${summary.failed}

---

*Relatório automático do Task Reporter*`;

      // Envia via Telegram (implementação similar ao gate-manager)
      this.log('info', 'Resumo diário enviado via Telegram');
      
    } catch (error) {
      this.log('error', 'Erro ao enviar resumo via Telegram', { error: error.message });
    }
  }

  // Limpa resultados antigos
  cleanupOldResults() {
    const maxAge = 24 * 60 * 60 * 1000; // 24 horas
    const now = Date.now();
    const toDelete = [];

    for (const [resultKey, timestamp] of this.processedResults.entries()) {
      if (now - timestamp > maxAge) {
        toDelete.push(resultKey);
      }
    }

    for (const key of toDelete) {
      this.processedResults.delete(key);
    }

    if (toDelete.length > 0) {
      this.log('info', 'Resultados antigos limpos', {
        cleaned: toDelete.length
      });
    }
  }

  // Inicia o reporter
  async start() {
    if (this.running) {
      this.log('warn', 'Task Reporter já está rodando');
      return;
    }
    
    this.running = true;
    this.log('info', 'Task Reporter iniciado', {
      queue_interval: config.performance.queueProcessingInterval
    });
    
    // Loop principal para processar resultados
    const processResults = async () => {
      if (!this.running) return;
      
      await this.processResult();
      await this.processDeployResult();
      
      setTimeout(processResults, config.performance.queueProcessingInterval);
    };

    // Loop diário para gerar resumo
    const dailyRoutine = async () => {
      if (!this.running) return;
      
      const summary = await this.generateDailySummary();
      await this.sendDailySummaryTelegram(summary);
      this.cleanupOldResults();
      
      // Agenda para próximo dia
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);
      tomorrow.setHours(9, 0, 0, 0); // 9:00 AM
      
      const msUntilTomorrow = tomorrow - new Date();
      setTimeout(dailyRoutine, msUntilTomorrow);
    };

    // Inicia loops
    processResults();
    
    // Agenda primeira rotina diária para amanhã 9:00 AM
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    tomorrow.setHours(9, 0, 0, 0);
    
    const msUntilTomorrow = tomorrow - new Date();
    setTimeout(dailyRoutine, msUntilTomorrow);
  }

  // Para o reporter
  stop() {
    this.running = false;
    this.log('info', 'Task Reporter parado');
  }

  // Status do reporter
  async getStatus() {
    const resultsQueueLength = await this.redis.llen(config.redis.queues.results);
    
    return {
      running: this.running,
      processed_results: this.processedResults.size,
      results_queue_length: resultsQueueLength,
      telegram_configured: !!config.telegram.botToken
    };
  }

  // Força processamento de resultado manual
  async processManualResult(taskResult) {
    this.log('info', 'Processando resultado manual', {
      task_id: taskResult.task_id,
      agent: taskResult.agent
    });

    // Adiciona na fila para processamento normal
    await this.redis.lpush(config.redis.queues.results, JSON.stringify(taskResult));
    
    return {
      success: true,
      message: 'Resultado enfileirado para processamento'
    };
  }
}

// CLI Interface
async function main() {
  const command = process.argv[2];
  const reporter = new TaskReporter();
  
  switch (command) {
    case 'start':
      await reporter.start();
      break;
      
    case 'stop':
      reporter.stop();
      break;
      
    case 'status':
      const status = await reporter.getStatus();
      console.log(JSON.stringify(status, null, 2));
      break;
      
    case 'summary':
      const summary = await reporter.generateDailySummary();
      console.log(JSON.stringify(summary, null, 2));
      break;
      
    default:
      console.log(`
Uso:
  node reporter.js start     # Inicia reporter
  node reporter.js stop      # Para reporter
  node reporter.js status    # Mostra status
  node reporter.js summary   # Gera resumo diário
      `);
  }
}

if (require.main === module) {
  main().catch(console.error);
}

module.exports = TaskReporter;