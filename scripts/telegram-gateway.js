#!/usr/bin/env node

/**
 * Telegram/WhatsApp Gateway - Comunicação externa para aprovação de tasks
 * 
 * Interface entre OpenClaw/Nanobots e humanos via Telegram/WhatsApp
 */

const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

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

  // Envia mensagem (simulado - integrar com APIs reais)
  async sendMessage(message, channel = 'telegram') {
    console.log(`📤 Enviando mensagem via ${channel}:`);
    console.log(message);
    
    // Simulação de envio
    const messageId = `msg-${Date.now()}-${crypto.randomBytes(4).toString('hex')}`;
    
    // Aqui seria integrado com APIs reais:
    // if (channel === 'telegram') {
    //   await this.sendTelegramMessage(message);
    // } else if (channel === 'whatsapp') {
    //   await this.sendWhatsAppMessage(message);
    // }

    return {
      success: true,
      message_id: messageId,
      channel,
      timestamp: new Date().toISOString()
    };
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
