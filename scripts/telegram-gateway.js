#!/usr/bin/env node

/**
 * Telegram/WhatsApp Gateway - Comunicação externa para aprovação de tasks
 * 
 * Interface entre OpenClaw/Nanobots e humanos via Telegram/WhatsApp
 */

const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const https = require('https');

class TelegramGateway {
  constructor() {
    this.configFile = path.join(__dirname, '../.ai-workspace/ecosystem/gateway-config.json');
    this.approvalQueueFile = path.join(__dirname, '../.ai-workspace/ecosystem/approval-queue.json');
    this.conversationsFile = path.join(__dirname, '../.ai-workspace/ecosystem/conversations.json');
    this.loadConfig();
  }

  loadConfig() {
    if (fs.existsSync(this.configFile)) {
      this.config = JSON.parse(fs.readFileSync(this.configFile, 'utf8'));
    } else {
      // Config padrão
      this.config = {
        telegram: {
          bot_token: process.env.TELEGRAM_BOT_TOKEN || '',
          chat_id: process.env.TELEGRAM_CHAT_ID || ''
        },
        whatsapp: {
          api_key: process.env.WHATSAPP_API_KEY || '',
          phone_number: process.env.WHATSAPP_PHONE || ''
        },
        human_contacts: {
          primary: process.env.HUMAN_CONTACT || '',
          fallback: []
        },
        auto_approve: {
          bug_fixes: true,
          documentation: true,
          tests: false
        }
      };
      this.saveConfig();
    }
  }

  saveConfig() {
    fs.writeFileSync(this.configFile, JSON.stringify(this.config, null, 2));
  }

  // Gera ID único para conversação
  generateConversationId() {
    return `conv-${Date.now()}-${crypto.randomBytes(4).toString('hex')}`;
  }

  // Cria mensagem formatada para Telegram/WhatsApp
  formatMessage(task, action = 'new_task') {
    const emojis = {
      new_task: '🆕',
      approval_request: '⏳',
      approved: '✅',
      rejected: '❌',
      question: '❓',
      info: 'ℹ️'
    };

    const emoji = emojis[action] || 'ℹ️';

    let message = `${emoji} *Task ID: ${task.id}*\n\n`;
    message += `📝 *Assunto:* ${task.subject || 'Sem assunto'}\n`;
    message += `🤖 *Fonte:* ${task.source || 'Sistema'}\n`;
    message += `📊 *Tipo:* ${task.type || 'FEATURE'}\n`;
    message += `⏰ *Data:* ${new Date(task.timestamp || Date.now()).toLocaleString('pt-BR')}\n\n`;

    if (task.description) {
      message += `📄 *Descrição:*\n${task.description}\n\n`;
    }

    if (task.related_files) {
      message += `📎 *Arquivos:* ${task.related_files}\n\n`;
    }

    // Botões de ação
    if (action === 'approval_request') {
      message += `🎯 *Ações Disponíveis:*\n`;
      message += `/approve_${task.id} - Aprovar task\n`;
      message += `/reject_${task.id} - Rejeitar task\n`;
      message += `/info_${task.id} - Mais informações\n`;
      message += `/priority_${task.id}_<high|medium|low> - Definir prioridade\n`;
    }

    return message;
  }

  // Envia mensagem via canal configurado ou fallback para log
  async sendMessage(message, channel = 'telegram') {
    const timestamp = new Date().toISOString();
    const results = [];

    // Tenta enviar pelo canal principal
    if (channel === 'telegram' && this.config.telegram.bot_token && this.config.telegram.chat_id) {
      try {
        const result = await this.sendTelegramMessage(message);
        console.log(`📤 Mensagem enviada via Telegram (msg_id: ${result.message_id})`);
        results.push({ success: true, channel: 'telegram', message_id: String(result.message_id) });
      } catch (error) {
        console.error(`❌ Telegram: ${error.message}`);
      }
    }

    // Broadcast para Slack se configurado
    const slackUrl = process.env.SLACK_WEBHOOK_URL || '';
    if (slackUrl) {
      try {
        await this.sendSlackMessage(slackUrl, message);
        console.log(`📤 Mensagem enviada via Slack`);
        results.push({ success: true, channel: 'slack' });
      } catch (error) {
        console.error(`❌ Slack: ${error.message}`);
      }
    }

    // Broadcast para Discord se configurado
    const discordUrl = process.env.DISCORD_WEBHOOK_URL || '';
    if (discordUrl) {
      try {
        await this.sendDiscordMessage(discordUrl, message);
        console.log(`� Mensagem enviada via Discord`);
        results.push({ success: true, channel: 'discord' });
      } catch (error) {
        console.error(`❌ Discord: ${error.message}`);
      }
    }

    // Fallback: salva localmente se nenhum canal funcionou
    const messageId = `msg-${Date.now()}-${crypto.randomBytes(4).toString('hex')}`;
    const logFile = path.join(__dirname, '../.ai-workspace/ecosystem/message-log.json');
    let log = [];
    if (fs.existsSync(logFile)) {
      try { log = JSON.parse(fs.readFileSync(logFile, 'utf8')); } catch (e) { /* ignore */ }
    }
    log.push({ id: messageId, channel, message, timestamp, delivered_to: results.map(r => r.channel) });
    // Mantém apenas últimas 200 mensagens
    if (log.length > 200) log = log.slice(-200);
    fs.writeFileSync(logFile, JSON.stringify(log, null, 2));

    if (results.length === 0) {
      console.log(`📤 Mensagem salva localmente (nenhum canal ativo): ${messageId}`);
    }

    return { success: results.length > 0, message_id: messageId, channel, timestamp, delivered_to: results };
  }

  // Envia mensagem real via Telegram Bot API
  async sendTelegramMessage(text) {
    return new Promise((resolve, reject) => {
      const payload = JSON.stringify({
        chat_id: this.config.telegram.chat_id,
        text,
        parse_mode: 'Markdown',
        disable_web_page_preview: true
      });

      const options = {
        hostname: 'api.telegram.org',
        port: 443,
        path: `/bot${this.config.telegram.bot_token}/sendMessage`,
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Content-Length': Buffer.byteLength(payload)
        }
      };

      const req = https.request(options, (res) => {
        let body = '';
        res.on('data', chunk => body += chunk);
        res.on('end', () => {
          try {
            const response = JSON.parse(body);
            if (response.ok) {
              resolve({ message_id: response.result.message_id });
            } else {
              reject(new Error(`Telegram API: ${response.description || 'Unknown error'}`));
            }
          } catch (e) {
            reject(new Error(`Invalid Telegram response: ${body.substring(0, 200)}`));
          }
        });
      });

      req.on('error', reject);
      req.write(payload);
      req.end();
    });
  }

  // Envia mensagem via Slack Webhook
  async sendSlackMessage(webhookUrl, text) {
    return new Promise((resolve, reject) => {
      const parsed = new URL(webhookUrl);
      const payload = JSON.stringify({
        text,
        unfurl_links: false,
        unfurl_media: false
      });

      const options = {
        hostname: parsed.hostname,
        port: 443,
        path: parsed.pathname,
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Content-Length': Buffer.byteLength(payload)
        }
      };

      const req = https.request(options, (res) => {
        let body = '';
        res.on('data', chunk => body += chunk);
        res.on('end', () => {
          if (res.statusCode === 200) {
            resolve({ ok: true });
          } else {
            reject(new Error(`Slack Webhook: ${res.statusCode} - ${body.substring(0, 200)}`));
          }
        });
      });

      req.on('error', reject);
      req.write(payload);
      req.end();
    });
  }

  // Envia mensagem via Discord Webhook
  async sendDiscordMessage(webhookUrl, text) {
    return new Promise((resolve, reject) => {
      const parsed = new URL(webhookUrl);
      // Discord tem limite de 2000 chars por mensagem
      const truncated = text.length > 1900 ? text.substring(0, 1900) + '...' : text;
      const payload = JSON.stringify({
        content: truncated,
        username: 'AI-NEXUS Bot'
      });

      const options = {
        hostname: parsed.hostname,
        port: 443,
        path: parsed.pathname + (parsed.search || ''),
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Content-Length': Buffer.byteLength(payload)
        }
      };

      const req = https.request(options, (res) => {
        let body = '';
        res.on('data', chunk => body += chunk);
        res.on('end', () => {
          if (res.statusCode >= 200 && res.statusCode < 300) {
            resolve({ ok: true });
          } else {
            reject(new Error(`Discord Webhook: ${res.statusCode} - ${body.substring(0, 200)}`));
          }
        });
      });

      req.on('error', reject);
      req.write(payload);
      req.end();
    });
  }

  // Processa task vinda do OpenClaw/Nanobot
  async processRemoteTask(taskData) {
    console.log(`🌐 Processando task remota: ${taskData.subject}`);

    const task = {
      id: this.generateTaskId(),
      ...taskData,
      timestamp: Date.now(),
      status: 'awaiting_approval',
      source: 'remote_agent'
    };

    // Salva na fila de aprovação
    const approvalQueue = this.loadApprovalQueue();
    approvalQueue.push(task);
    this.saveApprovalQueue(approvalQueue);

    // Envia para aprovação humana
    const message = this.formatMessage(task, 'approval_request');
    await this.sendMessage(message);

    // Inicia conversação
    const conversationId = this.startConversation(task);

    return {
      task_id: task.id,
      conversation_id: conversationId,
      status: 'awaiting_human_approval'
    };
  }

  // Gera ID para task
  generateTaskId() {
    return `REMOTE-${Date.now()}-${crypto.randomBytes(4).toString('hex')}`;
  }

  // Carrega fila de aprovação
  loadApprovalQueue() {
    if (!fs.existsSync(this.approvalQueueFile)) return [];
    return JSON.parse(fs.readFileSync(this.approvalQueueFile, 'utf8'));
  }

  // Salva fila de aprovação
  saveApprovalQueue(queue) {
    fs.writeFileSync(this.approvalQueueFile, JSON.stringify(queue, null, 2));
  }

  // Inicia conversação com humano
  startConversation(task) {
    const conversationId = this.generateConversationId();

    const conversations = this.loadConversations();
    conversations[conversationId] = {
      task_id: task.id,
      status: 'active',
      started_at: new Date().toISOString(),
      messages: [
        {
          type: 'system',
          content: 'Conversação iniciada para aprovação de task',
          timestamp: new Date().toISOString()
        }
      ]
    };

    this.saveConversations(conversations);
    return conversationId;
  }

  // Carrega conversações
  loadConversations() {
    if (!fs.existsSync(this.conversationsFile)) return {};
    return JSON.parse(fs.readFileSync(this.conversationsFile, 'utf8'));
  }

  // Salva conversações
  saveConversations(conversations) {
    fs.writeFileSync(this.conversationsFile, JSON.stringify(conversations, null, 2));
  }

  // Processa resposta do humano
  async processHumanResponse(response) {
    const { action, taskId, message, data } = response;

    const approvalQueue = this.loadApprovalQueue();
    const taskIndex = approvalQueue.findIndex(t => t.id === taskId);

    if (taskIndex === -1) {
      throw new Error(`Task ${taskId} não encontrada na fila de aprovação`);
    }

    const task = approvalQueue[taskIndex];

    // Adiciona mensagem à conversão
    await this.addMessageToConversation(taskId, {
      type: 'human',
      content: message,
      action,
      data,
      timestamp: new Date().toISOString()
    });

    let result;

    switch (action) {
      case 'approve':
        task.status = 'approved';
        task.approved_at = new Date().toISOString();
        task.approved_by = 'human';

        // Envia para o task detector criar task formal
        await this.sendToTaskDetector(task);

        result = { status: 'approved', message: '✅ Task aprovada e encaminhada para desenvolvimento' };
        break;

      case 'reject':
        task.status = 'rejected';
        task.rejected_at = new Date().toISOString();
        task.rejection_reason = message;

        result = { status: 'rejected', message: '❌ Task rejeitada' };
        break;

      case 'question':
        // Faz pergunta adicional
        const questionMessage = `❓ *Pergunta sobre ${taskId}:*\n\n${message}\n\nPor favor, responda com /answer_${taskId} <sua_resposta>`;
        await this.sendMessage(questionMessage);

        result = { status: 'question_asked', message: '❓ Pergunta enviada' };
        break;

      case 'priority':
        task.priority = data.priority;
        result = { status: 'priority_updated', message: `🎯 Prioridade atualizada para ${data.priority}` };
        break;

      default:
        throw new Error(`Ação desconhecida: ${action}`);
    }

    // Atualiza fila
    approvalQueue[taskIndex] = task;
    this.saveApprovalQueue(approvalQueue);

    // Envia confirmação
    const confirmationMessage = this.formatMessage(task, action);
    await this.sendMessage(confirmationMessage);

    return result;
  }

  // Adiciona mensagem à conversação
  async addMessageToConversation(taskId, message) {
    const conversations = this.loadConversations();

    // Encontra conversação pela task
    const conversationId = Object.keys(conversations).find(
      id => conversations[id].task_id === taskId
    );

    if (conversationId) {
      conversations[conversationId].messages.push(message);
      this.saveConversations(conversations);
    }
  }

  // Envia task para o task detector criar formalmente
  async sendToTaskDetector(approvedTask) {
    const TaskDetector = require('./task-detector');
    const detector = new TaskDetector();

    await detector.process('AI-ORQUESTADOR', approvedTask.subject, {
      description: approvedTask.description,
      source: 'telegram_gateway',
      original: `Task aprovada via Telegram/WhatsApp: ${approvedTask.id}`,
      related_files: approvedTask.related_files,
      priority: approvedTask.priority,
      type: approvedTask.type
    });
  }

  // Gera relatório diário de interações
  generateDailyReport() {
    const conversations = this.loadConversations();
    const approvalQueue = this.loadApprovalQueue();

    const today = new Date().toISOString().split('T')[0];
    const todayConversations = Object.values(conversations).filter(
      conv => conv.started_at.startsWith(today)
    );

    const report = {
      date: today,
      total_conversations: todayConversations.length,
      approved_tasks: approvalQueue.filter(t => t.status === 'approved').length,
      rejected_tasks: approvalQueue.filter(t => t.status === 'rejected').length,
      pending_tasks: approvalQueue.filter(t => t.status === 'awaiting_approval').length,
      conversations: todayConversations.map(conv => ({
        id: Object.keys(conversations).find(id => conversations[id] === conv),
        task_id: conv.task_id,
        status: conv.status,
        message_count: conv.messages.length
      }))
    };

    const reportFile = path.join(__dirname, `../.ai-workspace/ecosystem/daily-report-${today}.json`);
    fs.writeFileSync(reportFile, JSON.stringify(report, null, 2));

    return report;
  }
}

// CLI Interface
async function main() {
  const command = process.argv[2];

  if (command === 'daemon') {
    // Modo daemon - fica rodando continuamente
    console.log(`📱 Telegram Gateway iniciado em modo daemon...`);

    const gateway = new TelegramGateway();

    // Loop principal
    const runInterval = async () => {
      try {
        // Aqui poderia implementar polling de mensagens
        // Por enquanto, apenas mantém o processo ativo
        await new Promise(resolve => setTimeout(resolve, 60000)); // 1 minuto
        runInterval(); // Próximo ciclo
      } catch (error) {
        console.error('Erro no ciclo do gateway:', error);
        setTimeout(runInterval, 30000); // Retry em 30 segundos
      }
    };

    runInterval();
    return;
  }

  const gateway = new TelegramGateway();

  switch (command) {
    case 'send-task':
      // Simula envio de task do OpenClaw
      const taskData = {
        subject: process.argv[3] || 'Task de teste',
        description: process.argv[4] || 'Descrição da task',
        type: process.argv[5] || 'FEATURE',
        related_files: process.argv[6] || 'N/A'
      };

      const result = await gateway.processRemoteTask(taskData);
      console.log(`✅ Task enviada: ${result.task_id}`);
      console.log(`💬 Conversação: ${result.conversation_id}`);
      break;

    case 'approve':
      const taskId = process.argv[3];
      const response = {
        action: 'approve',
        taskId,
        message: 'Task aprovada pelo humano',
        data: {}
      };

      await gateway.processHumanResponse(response);
      console.log(`✅ Task ${taskId} aprovada`);
      break;

    case 'reject':
      const rejectTaskId = process.argv[3];
      const rejectReason = process.argv[4] || 'Task rejeitada';
      const rejectResponse = {
        action: 'reject',
        taskId: rejectTaskId,
        message: rejectReason,
        data: {}
      };

      await gateway.processHumanResponse(rejectResponse);
      console.log(`❌ Task ${rejectTaskId} rejeitada`);
      break;

    case 'report':
      const report = gateway.generateDailyReport();
      console.log('📊 Relatório Diário:');
      console.log(`  Conversas: ${report.total_conversations}`);
      console.log(`  Aprovadas: ${report.approved_tasks}`);
      console.log(`  Rejeitadas: ${report.rejected_tasks}`);
      console.log(`  Pendentes: ${report.pending_tasks}`);
      break;

    default:
      console.log(`
Uso:
  node scripts/telegram-gateway.js daemon                    # Modo daemon
  node scripts/telegram-gateway.js send-task <subject> <description> <type> <files>
  node scripts/telegram-gateway.js approve <task-id>
  node scripts/telegram-gateway.js reject <task-id> <reason>
  node scripts/telegram-gateway.js report
      `);
  }
}

if (require.main === module) {
  main().catch(console.error);
}

module.exports = TelegramGateway;
