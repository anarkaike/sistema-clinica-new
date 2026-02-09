#!/usr/bin/env node

/**
 * Telegram Webhook Handler para OpenHands Bot
 * Recebe comandos e aprovações via Telegram
 */

const express = require('express');
const OpenHandsBot = require('./openhands-bot');
require('dotenv').config();

class TelegramWebhook {
    constructor() {
        this.app = express();
        this.bot = new OpenHandsBot();
        this.telegramToken = process.env.TELEGRAM_BOT_TOKEN;
        this.webhookSecret = process.env.TELEGRAM_WEBHOOK_SECRET;
        this.port = process.env.TELEGRAM_WEBHOOK_PORT || 3000;
        
        this.setupMiddleware();
        this.setupRoutes();
    }

    setupMiddleware() {
        this.app.use(express.json());
        
        // Verificação de webhook secret
        this.app.use((req, res, next) => {
            if (req.headers['x-telegram-bot-api-secret-token'] !== this.webhookSecret) {
                return res.status(403).json({ error: 'Unauthorized' });
            }
            next();
        });
    }

    setupRoutes() {
        // Webhook endpoint
        this.app.post('/webhook', this.handleWebhook.bind(this));
        
        // Health check
        this.app.get('/health', (req, res) => {
            res.json({ status: 'ok', timestamp: new Date().toISOString() });
        });
        
        // Status endpoint
        this.app.get('/status', async (req, res) => {
            const tasks = await this.bot.buscarTarefasDisponiveis();
            res.json({
                available_tasks: tasks.length,
                bot_status: 'running',
                timestamp: new Date().toISOString()
            });
        });
    }

    async handleWebhook(req, res) {
        try {
            const update = req.body;
            
            if (update.message) {
                await this.handleMessage(update.message);
            } else if (update.callback_query) {
                await this.handleCallbackQuery(update.callback_query);
            }
            
            res.json({ ok: true });
        } catch (error) {
            console.error('Erro no webhook:', error);
            res.status(500).json({ error: 'Internal server error' });
        }
    }

    async handleMessage(message) {
        const chatId = message.chat.id;
        const text = message.text?.toLowerCase();
        const username = message.from.username;
        
        console.log(`Mensagem recebida de @${username}: ${text}`);
        
        // Comandos
        if (text === '/start') {
            await this.sendWelcomeMessage(chatId);
        } else if (text === '/status') {
            await this.sendStatusMessage(chatId);
        } else if (text === '/tasks') {
            await this.sendTasksMessage(chatId);
        } else if (text === 'sim' || text === 'pode começar' || text === 'aprovado') {
            await this.handleApproval(chatId, username);
        } else if (text === 'não' || text === 'cancelar' || text === 'parar') {
            await this.handleRejection(chatId, username);
        } else {
            await this.sendHelpMessage(chatId);
        }
    }

    async handleCallbackQuery(callbackQuery) {
        const data = callbackQuery.data;
        const chatId = callbackQuery.message.chat.id;
        
        if (data.startsWith('approve_')) {
            const taskId = data.replace('approve_', '');
            await this.handleTaskApproval(chatId, taskId);
        } else if (data.startsWith('reject_')) {
            const taskId = data.replace('reject_', '');
            await this.handleTaskRejection(chatId, taskId);
        }
        
        // Responder ao callback
        await this.answerCallbackQuery(callbackQuery.id);
    }

    async sendWelcomeMessage(chatId) {
        const message = `🤖 *Bem-vindo ao OpenHands Bot!*

Eu sou o assistente de automação do sistema clínica. Posso:

📋 *Buscar tarefas* automaticamente
🔀 *Criar branches* e Pull Requests
🚀 *Executar trabalhos* sem intervenção manual
📢 *Notificar* sobre o progresso

*Comandos disponíveis:*
/start - Mostra esta mensagem
/status - Status do bot e do sistema
/tasks - Lista tarefas disponíveis
"sim" - Aprova execução da tarefa atual
"não" - Cancela execução

Estou sempre monitorando novas tarefas! 🚀`;

        await this.sendMessage(chatId, message);
    }

    async sendStatusMessage(chatId) {
        try {
            const tasks = await this.bot.buscarTarefasDisponiveis();
            const inDevDir = '.ai-doc/data/tasks/33--in-dev';
            const doneDir = '.ai-doc/data/tasks/77--done';
            
            const inDevCount = await this.countFiles(inDevDir);
            const doneCount = await this.countFiles(doneDir);
            
            const message = `📊 *Status do OpenHands Bot*

🤖 *Bot Status:* Online ✅
📋 *Tarefas Disponíveis:* ${tasks.length}
🔄 *Em Desenvolvimento:* ${inDevCount}
✅ *Concluídas:* ${doneCount}

*Última verificação:* ${new Date().toLocaleString('pt-BR')}

Sistema operando normalmente! 🚀`;

            await this.sendMessage(chatId, message);
        } catch (error) {
            await this.sendMessage(chatId, '❌ Erro ao obter status do sistema');
        }
    }

    async sendTasksMessage(chatId) {
        try {
            const tasks = await this.bot.buscarTarefasDisponiveis();
            
            if (tasks.length === 0) {
                await this.sendMessage(chatId, '📋 Nenhuma tarefa disponível no momento.');
                return;
            }
            
            let message = `📋 *Tarefas Disponíveis (${tasks.length})*\n\n`;
            
            tasks.forEach((task, index) => {
                message += `${index + 1}. *${task.title}*\n`;
                message += `   👤 ${task.owner} | 📁 ${task.filename}\n\n`;
            });
            
            message += `Use "sim" para aprovar a primeira tarefa da lista.`;
            
            await this.sendMessage(chatId, message);
        } catch (error) {
            await this.sendMessage(chatId, '❌ Erro ao buscar tarefas');
        }
    }

    async handleApproval(chatId, username) {
        try {
            // Salvar aprovação para o cron processar
            const approvalFile = '.ai-workspace/approval.json';
            const approval = {
                approved: true,
                approved_by: username,
                approved_at: new Date().toISOString(),
                chat_id: chatId
            };
            
            require('fs').promises.writeFile(approvalFile, JSON.stringify(approval, null, 2));
            
            await this.sendMessage(chatId, '✅ *Aprovação recebida!*\n\nVou começar a trabalhar na tarefa agora mesmo. Você receberá atualizações sobre o progresso. 🚀');
            
            // Opcional: disparar execução imediata
            setTimeout(() => {
                this.executeBot();
            }, 1000);
            
        } catch (error) {
            await this.sendMessage(chatId, '❌ Erro ao processar aprovação');
        }
    }

    async handleRejection(chatId, username) {
        try {
            const approvalFile = '.ai-workspace/approval.json';
            const approval = {
                approved: false,
                rejected_by: username,
                rejected_at: new Date().toISOString(),
                chat_id: chatId
            };
            
            require('fs').promises.writeFile(approvalFile, JSON.stringify(approval, null, 2));
            
            await this.sendMessage(chatId, '🛑 *Execução cancelada*\n\nEntendido! Vou aguardar novas instruções. A tarefa permanecerá na fila.');
            
        } catch (error) {
            await this.sendMessage(chatId, '❌ Erro ao processar cancelamento');
        }
    }

    async sendHelpMessage(chatId) {
        const message = `🤖 *Comandos do OpenHands Bot*

/start - Mensagem de boas-vindas
/status - Status do sistema
/tasks - Listar tarefas disponíveis
"sim" - Aprovar execução
"não" - Cancelar execução

Estou aqui para ajudar! 🚀`;

        await this.sendMessage(chatId, message);
    }

    async sendMessage(chatId, text) {
        const url = `https://api.telegram.org/bot${this.telegramToken}/sendMessage`;
        
        try {
            const response = await fetch(url, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    chat_id: chatId,
                    text: text,
                    parse_mode: 'Markdown'
                })
            });
            
            const result = await response.json();
            if (!result.ok) {
                console.error('Erro ao enviar mensagem:', result);
            }
        } catch (error) {
            console.error('Erro ao enviar mensagem:', error);
        }
    }

    async answerCallbackQuery(callbackQueryId) {
        const url = `https://api.telegram.org/bot${this.telegramToken}/answerCallbackQuery`;
        
        try {
            await fetch(url, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    callback_query_id: callbackQueryId
                })
            });
        } catch (error) {
            console.error('Erro ao responder callback:', error);
        }
    }

    async countFiles(dir) {
        try {
            const fs = require('fs').promises;
            const files = await fs.readdir(dir);
            return files.filter(f => f.endsWith('.md')).length;
        } catch {
            return 0;
        }
    }

    async executeBot() {
        const { spawn } = require('child_process');
        
        const bot = spawn('node', ['scripts/openhands-bot.js'], {
            stdio: 'inherit',
            cwd: process.cwd()
        });
        
        bot.on('close', (code) => {
            console.log(`Bot execution finished with code ${code}`);
        });
    }

    start() {
        this.app.listen(this.port, () => {
            console.log(`🚀 Telegram webhook server running on port ${this.port}`);
            console.log(`📡 Webhook URL: https://your-domain.com/webhook`);
        });
    }
}

// Iniciar servidor se chamado diretamente
if (require.main === module) {
    const webhook = new TelegramWebhook();
    webhook.start();
}

module.exports = TelegramWebhook;
