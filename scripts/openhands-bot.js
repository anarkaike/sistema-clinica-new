#!/usr/bin/env node

/**
 * OpenHands Bot - Versão Simplificada para Teste
 */

require('dotenv').config();
const fs = require('fs').promises;
const path = require('path');
const { execSync } = require('child_process');

class OpenHandsBot {
    constructor() {
        this.projectRoot = process.cwd();
        this.tasksDir = path.join(this.projectRoot, '.ai-doc/data/tasks');
        this.telegramToken = process.env.TELEGRAM_BOT_TOKEN;
        this.telegramChatId = process.env.TELEGRAM_CHAT_ID;
    }

    async buscarTarefasDisponiveis() {
        try {
            const backlogDir = path.join(this.tasksDir, '55--backlog');
            const files = await fs.readdir(backlogDir);
            const tarefas = [];
            
            for (const file of files) {
                if (file.endsWith('.md')) {
                    const content = await fs.readFile(path.join(backlogDir, file), 'utf8');
                    const task = this.parseTaskFile(file, content);
                    if (task) tarefas.push(task);
                }
            }
            
            return tarefas;
        } catch (error) {
            console.log('Nenhuma tarefa encontrada ou erro:', error.message);
            return [];
        }
    }

    parseTaskFile(filename, content) {
        try {
            const frontmatter = this.extractFrontmatter(content);
            const title = frontmatter.title || filename.replace('.md', '');
            const owner = frontmatter.owner || 'Sem dono';
            
            return {
                filename,
                title,
                owner,
                content,
                frontmatter
            };
        } catch (error) {
            console.error(`Erro ao parsear task ${filename}:`, error);
            return null;
        }
    }

    extractFrontmatter(content) {
        const match = content.match(/^---\n([\s\S]*?)\n---/);
        if (!match) return {};
        
        const frontmatter = {};
        const lines = match[1].split('\n');
        
        for (const line of lines) {
            const [key, ...valueParts] = line.split(':');
            if (key && valueParts.length > 0) {
                frontmatter[key.trim()] = valueParts.join(':').trim();
            }
        }
        
        return frontmatter;
    }

    async enviarMensagemTelegram(mensagem) {
        if (!this.telegramToken || !this.telegramChatId) {
            console.log('❌ Telegram não configurado');
            console.log('Tokens atuais:');
            console.log('TELEGRAM_BOT_TOKEN:', this.telegramToken ? '✅ Configurado' : '❌ Não configurado');
            console.log('TELEGRAM_CHAT_ID:', this.telegramChatId ? '✅ Configurado' : '❌ Não configurado');
            return false;
        }

        try {
            const url = `https://api.telegram.org/bot${this.telegramToken}/sendMessage`;
            
            const response = await fetch(url, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    chat_id: this.telegramChatId,
                    text: mensagem,
                    parse_mode: 'Markdown'
                })
            });

            const result = await response.json();
            if (result.ok) {
                console.log('✅ Mensagem enviada com sucesso ao Telegram');
                return true;
            } else {
                console.error('❌ Erro ao enviar mensagem:', result);
                return false;
            }
        } catch (error) {
            console.error('❌ Erro ao enviar mensagem para Telegram:', error.message);
            return false;
        }
    }

    formatarMensagemTarefa(task) {
        return `🤖 *OpenHands - Nova Tarefa Disponível*

📋 *Título:* ${task.title}
👤 *Owner:* ${task.owner}
📁 *Arquivo:* ${task.filename}

*Descrição:*
${this.extractDescription(task.content)}

---
Posso começar a trabalhar nesta tarefa? Responda "sim" para aprovar.`;
    }

    extractDescription(content) {
        const withoutFrontmatter = content.replace(/^---\n[\s\S]*?\n---\n/, '');
        const lines = withoutFrontmatter.split('\n');
        const description = [];
        
        for (const line of lines) {
            if (line.startsWith('##') || line.startsWith('---')) break;
            if (line.trim()) description.push(line.trim());
            if (description.length >= 5) break;
        }
        
        return description.join('\n').substring(0, 300) + '...';
    }

    async executarFluxoCompleto() {
        console.log('🚀 Iniciando fluxo OpenHands...');
        
        try {
            // 1. Buscar tarefas disponíveis
            const tarefas = await this.buscarTarefasDisponiveis();
            
            if (tarefas.length === 0) {
                console.log('📋 Nenhuma tarefa disponível encontrada');
                console.log('💡 Crie uma tarefa em .ai-doc/data/tasks/55--backlog/');
                return;
            }
            
            // 2. Pegar primeira tarefa
            const task = tarefas[0];
            console.log(`📋 Tarefa encontrada: "${task.title}"`);
            
            // 3. Enviar para aprovação
            const mensagem = this.formatarMensagemTarefa(task);
            console.log('📱 Enviando mensagem para Telegram...');
            const enviada = await this.enviarMensagemTelegram(mensagem);
            
            if (enviada) {
                console.log('✅ Mensagem enviada! Aguardando aprovação no Telegram...');
                console.log('💡 Responda "sim" no Telegram para aprovar a tarefa');
            } else {
                console.log('❌ Falha ao enviar mensagem para Telegram');
            }
            
        } catch (error) {
            console.error('❌ Erro no fluxo principal:', error.message);
        }
    }
}

// Executar se chamado diretamente
if (require.main === module) {
    const bot = new OpenHandsBot();
    bot.executarFluxoCompleto().catch(console.error);
}

module.exports = OpenHandsBot;
