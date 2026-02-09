#!/usr/bin/env node

/**
<<<<<<< HEAD
 * OpenHands Task Automation Bot
 * Sistema completo de automação de tarefas com integração Telegram
 */

const fs = require('fs').promises;
const path = require('path');
const { execSync } = require('child_process');
require('dotenv').config();
=======
 * OpenHands Bot - Versão Simplificada para Teste
 */

require('dotenv').config();
const fs = require('fs').promises;
const path = require('path');
const { execSync } = require('child_process');
>>>>>>> master

class OpenHandsBot {
    constructor() {
        this.projectRoot = process.cwd();
        this.tasksDir = path.join(this.projectRoot, '.ai-doc/data/tasks');
        this.telegramToken = process.env.TELEGRAM_BOT_TOKEN;
        this.telegramChatId = process.env.TELEGRAM_CHAT_ID;
<<<<<<< HEAD
        this.githubToken = process.env.GITHUB_TOKEN;
        this.repoOwner = process.env.REPO_OWNER || 'anarkaike';
        this.repoName = process.env.REPO_NAME || 'sistema-clinica-new';
    }

    /**
     * Busca tarefas disponíveis no sistema
     */
    async buscarTarefasDisponiveis() {
        try {
            const backlogDir = path.join(this.tasksDir, '55--backlog');
            const getNewTaskDir = path.join(this.tasksDir, '22--get-a-new-task');

            const tarefas = [];

            // Buscar em ambas as pastas
            for (const dir of [backlogDir, getNewTaskDir]) {
                try {
                    const files = await fs.readdir(dir);
                    for (const file of files) {
                        if (file.endsWith('.md')) {
                            const content = await fs.readFile(path.join(dir, file), 'utf8');
                            const task = this.parseTaskFile(file, content);
                            if (task) tarefas.push(task);
                        }
                    }
                } catch (error) {
                    console.log(`Diretório ${dir} não encontrado ou vazio`);
                }
            }

            return tarefas;
        } catch (error) {
            console.error('Erro ao buscar tarefas:', error);
=======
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
>>>>>>> master
            return [];
        }
    }

<<<<<<< HEAD
    /**
     * Parse do arquivo de task
     */
=======
>>>>>>> master
    parseTaskFile(filename, content) {
        try {
            const frontmatter = this.extractFrontmatter(content);
            const title = frontmatter.title || filename.replace('.md', '');
            const owner = frontmatter.owner || 'Sem dono';
<<<<<<< HEAD
            const status = frontmatter.status || 'pending';

=======
            
>>>>>>> master
            return {
                filename,
                title,
                owner,
<<<<<<< HEAD
                status,
=======
>>>>>>> master
                content,
                frontmatter
            };
        } catch (error) {
            console.error(`Erro ao parsear task ${filename}:`, error);
            return null;
        }
    }

<<<<<<< HEAD
    /**
     * Extrai frontmatter do conteúdo
     */
    extractFrontmatter(content) {
        const match = content.match(/^---\n([\s\S]*?)\n---/);
        if (!match) return {};

        const frontmatter = {};
        const lines = match[1].split('\n');

=======
    extractFrontmatter(content) {
        const match = content.match(/^---\n([\s\S]*?)\n---/);
        if (!match) return {};
        
        const frontmatter = {};
        const lines = match[1].split('\n');
        
>>>>>>> master
        for (const line of lines) {
            const [key, ...valueParts] = line.split(':');
            if (key && valueParts.length > 0) {
                frontmatter[key.trim()] = valueParts.join(':').trim();
            }
        }
<<<<<<< HEAD

        return frontmatter;
    }

    /**
     * Envia mensagem para o Telegram
     */
    async enviarMensagemTelegram(mensagem) {
        if (!this.telegramToken || !this.telegramChatId) {
            console.log('Telegram não configurado - Mensagem:', mensagem);
            return;
=======
        
        return frontmatter;
    }

    async enviarMensagemTelegram(mensagem) {
        if (!this.telegramToken || !this.telegramChatId) {
            console.log('❌ Telegram não configurado');
            console.log('Tokens atuais:');
            console.log('TELEGRAM_BOT_TOKEN:', this.telegramToken ? '✅ Configurado' : '❌ Não configurado');
            console.log('TELEGRAM_CHAT_ID:', this.telegramChatId ? '✅ Configurado' : '❌ Não configurado');
            return false;
>>>>>>> master
        }

        try {
            const url = `https://api.telegram.org/bot${this.telegramToken}/sendMessage`;
<<<<<<< HEAD
=======
            
>>>>>>> master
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
<<<<<<< HEAD
                console.log('Mensagem enviada com sucesso ao Telegram');
            } else {
                console.error('Erro ao enviar mensagem:', result);
            }
        } catch (error) {
            console.error('Erro ao enviar mensagem para Telegram:', error);
        }
    }

    /**
     * Formata mensagem de tarefa para Telegram
     */
=======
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

>>>>>>> master
    formatarMensagemTarefa(task) {
        return `🤖 *OpenHands - Nova Tarefa Disponível*

📋 *Título:* ${task.title}
👤 *Owner:* ${task.owner}
📁 *Arquivo:* ${task.filename}
<<<<<<< HEAD
📊 *Status:* ${task.status}
=======
>>>>>>> master

*Descrição:*
${this.extractDescription(task.content)}

---
Posso começar a trabalhar nesta tarefa? Responda "sim" para aprovar.`;
    }

<<<<<<< HEAD
    /**
     * Extrai descrição do conteúdo da task
     */
    extractDescription(content) {
        // Remove frontmatter
        const withoutFrontmatter = content.replace(/^---\n[\s\S]*?\n---\n/, '');

        // Pega primeiras linhas até encontrar ## ou ---
        const lines = withoutFrontmatter.split('\n');
        const description = [];

=======
    extractDescription(content) {
        const withoutFrontmatter = content.replace(/^---\n[\s\S]*?\n---\n/, '');
        const lines = withoutFrontmatter.split('\n');
        const description = [];
        
>>>>>>> master
        for (const line of lines) {
            if (line.startsWith('##') || line.startsWith('---')) break;
            if (line.trim()) description.push(line.trim());
            if (description.length >= 5) break;
        }
<<<<<<< HEAD

        return description.join('\n').substring(0, 300) + '...';
    }

    /**
     * Move tarefa para desenvolvimento
     */
    async moverTarefaParaDesenvolvimento(task) {
        try {
            const sourcePath = path.join(this.tasksDir, '55--backlog', task.filename);
            const targetPath = path.join(this.tasksDir, '33--in-dev', task.filename);

            // Verifica se arquivo existe em backlog
            try {
                await fs.access(sourcePath);
            } catch {
                // Tenta no get-a-new-task
                const altSourcePath = path.join(this.tasksDir, '22--get-a-new-task', task.filename);
                await fs.access(altSourcePath);
                sourcePath = altSourcePath;
            }

            await fs.rename(sourcePath, targetPath);
            console.log(`Tarefa ${task.filename} movida para desenvolvimento`);

            return true;
        } catch (error) {
            console.error('Erro ao mover tarefa:', error);
            return false;
        }
    }

    /**
     * Cria branch para a tarefa
     */
    async criarBranch(task) {
        try {
            const branchName = `openhands-${Date.now()}-${task.filename.replace('.md', '').toLowerCase()}`;

            // Garante que estamos na branch master
            execSync('git checkout master', { stdio: 'inherit' });
            execSync('git pull origin master', { stdio: 'inherit' });

            // Cria nova branch
            execSync(`git checkout -b ${branchName}`, { stdio: 'inherit' });

            console.log(`Branch ${branchName} criada com sucesso`);
            return branchName;
        } catch (error) {
            console.error('Erro ao criar branch:', error);
            return null;
        }
    }

    /**
     * Executa tarefa (simulação - aqui viria a lógica real)
     */
    async executarTarefa(task, branchName) {
        try {
            console.log(`Executando tarefa: ${task.title}`);

            // Simulação de trabalho
            await new Promise(resolve => setTimeout(resolve, 2000));

            // Atualiza status da task
            await this.atualizarStatusTask(task, 'in_progress');

            // Simulação de conclusão
            await new Promise(resolve => setTimeout(resolve, 3000));

            await this.atualizarStatusTask(task, 'completed');

            console.log(`Tarefa ${task.title} concluída`);
            return true;
        } catch (error) {
            console.error('Erro ao executar tarefa:', error);
            return false;
        }
    }

    /**
     * Atualiza status da task no arquivo
     */
    async atualizarStatusTask(task, newStatus) {
        try {
            const taskPath = path.join(this.tasksDir, '33--in-dev', task.filename);
            let content = await fs.readFile(taskPath, 'utf8');

            // Atualiza status no frontmatter
            content = content.replace(
                /^status: .*/m,
                `status: ${newStatus}`
            );

            await fs.writeFile(taskPath, content);
            console.log(`Status da tarefa atualizado para: ${newStatus}`);
        } catch (error) {
            console.error('Erro ao atualizar status:', error);
        }
    }

    /**
     * Cria Pull Request
     */
    async criarPullRequest(task, branchName) {
        try {
            if (!this.githubToken) {
                console.log('GitHub não configurado - pulando PR');
                return null;
            }

            // Faz commit e push
            execSync('git add .', { stdio: 'inherit' });
            execSync(`git commit -m "feat: ${task.title.replace(/"/g, '\\"')}"`, { stdio: 'inherit' });
            execSync(`git push origin ${branchName}`, { stdio: 'inherit' });

            // Cria PR via GitHub API
            const prData = {
                title: `[OpenHands] ${task.title}`,
                head: branchName,
                base: 'main',
                body: `Pull Request automático gerado pelo OpenHands Bot\n\n**Tarefa:** ${task.title}\n**Arquivo:** ${task.filename}\n\n✨ Bot automation powered by OpenHands`
            };

            const response = await fetch(
                `https://api.github.com/repos/${this.repoOwner}/${this.repoName}/pulls`,
                {
                    method: 'POST',
                    headers: {
                        'Authorization': `token ${this.githubToken}`,
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(prData)
                }
            );

            const pr = await response.json();
            if (response.ok) {
                console.log(`Pull Request criado: ${pr.html_url}`);
                return pr.html_url;
            } else {
                console.error('Erro ao criar PR:', pr);
                return null;
            }
        } catch (error) {
            console.error('Erro ao criar Pull Request:', error);
            return null;
        }
    }

    /**
     * Move tarefa para concluídas
     */
    async moverTarefaParaConcluidas(task) {
        try {
            const sourcePath = path.join(this.tasksDir, '33--in-dev', task.filename);
            const targetPath = path.join(this.tasksDir, '77--done', task.filename);

            await fs.rename(sourcePath, targetPath);
            console.log(`Tarefa ${task.filename} movida para concluídas`);

            return true;
        } catch (error) {
            console.error('Erro ao mover tarefa para concluídas:', error);
            return false;
        }
    }

    /**
     * Envia notificação de conclusão
     */
    async notificarConclusao(task, prUrl) {
        const mensagem = `✅ *OpenHands - Tarefa Concluída!*

📋 *Título:* ${task.title}
🔗 *Pull Request:* ${prUrl || 'N/A'}
📊 *Status:* Concluída

A tarefa foi executada com sucesso e o PR está pronto para revisão!

---
🤖 OpenHands Bot - Automação Inteligente`;

        await this.enviarMensagemTelegram(mensagem);
    }

    /**
     * Fluxo principal de automação
     */
    async executarFluxoCompleto() {
        console.log('🚀 Iniciando fluxo OpenHands...');

        try {
            // 1. Buscar tarefas disponíveis
            const tarefas = await this.buscarTarefasDisponiveis();

            if (tarefas.length === 0) {
                console.log('Nenhuma tarefa disponível encontrada');
                return;
            }

            // 2. Pegar primeira tarefa
            const task = tarefas[0];
            console.log(`Tarefa encontrada: ${task.title}`);

            // 3. Enviar para aprovação
            const mensagem = this.formatarMensagemTarefa(task);
            await this.enviarMensagemTelegram(mensagem);

            // 4. Aguardar aprovação (simulação - em prod seria webhook)
            console.log('Aguardando aprovação do usuário...');
            await new Promise(resolve => setTimeout(resolve, 5000)); // Simula espera

            // 5. Mover para desenvolvimento
            const movida = await this.moverTarefaParaDesenvolvimento(task);
            if (!movida) return;

            // 6. Criar branch
            const branchName = await this.criarBranch(task);
            if (!branchName) return;

            // 7. Executar tarefa
            const executada = await this.executarTarefa(task, branchName);
            if (!executada) return;

            // 8. Criar Pull Request
            const prUrl = await this.criarPullRequest(task, branchName);

            // 9. Mover para concluídas
            await this.moverTarefaParaConcluidas(task);

            // 10. Notificar conclusão
            await this.notificarConclusao(task, prUrl);

            console.log('✅ Fluxo OpenHands concluído com sucesso!');

        } catch (error) {
            console.error('Erro no fluxo principal:', error);
=======
        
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
>>>>>>> master
        }
    }
}

// Executar se chamado diretamente
if (require.main === module) {
    const bot = new OpenHandsBot();
    bot.executarFluxoCompleto().catch(console.error);
}

module.exports = OpenHandsBot;
