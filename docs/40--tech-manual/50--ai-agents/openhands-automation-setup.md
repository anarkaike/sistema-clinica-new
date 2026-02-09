# OpenHands Automation Setup

## 🚀 Configuração do Sistema de Automação Completa

Este documento descreve como configurar o fluxo completo de automação OpenHands com integração Telegram.

## 📋 Componentes

### 1. **OpenHands Bot** (`scripts/openhands-bot.js`)
- Busca automaticamente tarefas do sistema
- Cria branches e Pull Requests
- Executa o fluxo completo de desenvolvimento
- Envia notificações de progresso

### 2. **Telegram Webhook** (`scripts/telegram-webhook.js`)
- Recebe comandos e aprovações via Telegram
- Interface interativa para o usuário
- Status em tempo real do sistema

### 3. **Cron Automation** (`scripts/openhands-cron.sh`)
- Executado automaticamente a cada 30 minutos
- Verifica novas tarefas disponíveis
- Gerencia concorrência e logs

## 🔧 Configuração

### 1. Variáveis de Ambiente
Copie `.env.openhands` para `.env` e configure:

```bash
# Telegram
TELEGRAM_BOT_TOKEN=123456:ABC-DEF1234ghIkl-zyx57W2v1u123ew11
TELEGRAM_CHAT_ID=123456789
TELEGRAM_WEBHOOK_SECRET=secret123

# GitHub
GITHUB_TOKEN=ghp_xxxxxxxxxxxxxxxxxxxx
REPO_OWNER=anarkaike
REPO_NAME=sistema-clinica-new
```

### 2. Criar Bot Telegram
1. Fale com [@BotFather](https://t.me/botfather)
2. `/newbot` - Criar novo bot
3. Obtenha o token
4. Configure webhook:
   ```bash
   curl -X POST "https://api.telegram.org/bot<TOKEN>/setWebhook" \
        -H "Content-Type: application/json" \
        -d '{"url": "https://seu-dominio.com/webhook", "secret_token": "secret123"}'
   ```

### 3. Configurar Cron
Adicione ao crontab:
```bash
# OpenHands automation - roda a cada 30 minutos
*/30 * * * * /root/projects/dev/sistema-clinica-new/scripts/openhands-cron.sh
```

## 🔄 Fluxo de Funcionamento

### 1. **Busca Automática**
- Cron executa a cada 30 minutos
- Verifica `.ai-doc/data/tasks/55--backlog/` e `22--get-a-new-task/`
- Encontra primeira tarefa disponível

### 2. **Solicitação de Aprovação**
- Envia mensagem formatada para Telegram
- Aguarda resposta do usuário
- Opções: "sim"/"pode começar" ou "não"/"cancelar"

### 3. **Execução Aprovada**
- Move tarefa para `33--in-dev/`
- Cria branch automaticamente
- Executa implementação
- Cria Pull Request
- Move para `77--done/`

### 4. **Notificação Final**
- Envia link do PR
- Informa sobre conclusão
- Aguarda próxima tarefa

## 📱 Comandos Telegram

- `/start` - Mensagem de boas-vindas
- `/status` - Status do sistema
- `/tasks` - Listar tarefas disponíveis
- "sim" - Aprovar execução
- "não" - Cancelar execução

## 🛠️ Instalação

### 1. Dependências
```bash
npm install express dotenv node-fetch
```

### 2. Permissões
```bash
chmod +x scripts/openhands-cron.sh
```

### 3. Teste Manual
```bash
# Testar bot
node scripts/openhands-bot.js

# Testar webhook
node scripts/telegram-webhook.js
```

## 📊 Monitoramento

### Logs
- `.ai-workspace/logs/openhands-cron.log` - Log do cron
- `.ai-workspace/logs/openhands.log` - Log do bot

### Status
- Endpoint `/health` - Health check
- Endpoint `/status` - Status das tarefas

## 🔒 Segurança

- Webhook secret token
- Rate limiting implícito
- PID file para evitar duplicação
- Sanitização de inputs

## 🚀 Deploy

### Produção
1. Configure variáveis de ambiente
2. Setup webhook público (ngrok para testes)
3. Configure cron job
4. Monitore logs iniciais

### Testes
```bash
# Teste local com ngrok
ngrok http 3000

# Configure webhook com URL do ngrok
curl -X POST "https://api.telegram.org/bot<TOKEN>/setWebhook" \
     -d '{"url": "https://abc123.ngrok.io/webhook"}'
```

## 📈 Métricas

- Tasks processadas/dia
- Tempo médio de execução
- Taxa de aprovação
- PRs criados automaticamente

---

**Pronto!** Seu sistema OpenHands está configurado para automação completa. 🤖✨
