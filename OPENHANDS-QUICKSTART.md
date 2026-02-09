# 🤖 OpenHands - Guia Rápido de Produção

## 🚀 Setup Imediato

### 1. Configurar Ambiente
```bash
npm run openhands:setup:production
```

### 2. Configurar Telegram Bot
1. Fale com [@BotFather](https://t.me/botfather)
2. `/newbot` - Criar bot "OpenHands Assistant"
3. Copie o token (ex: `123456:ABC-DEF1234ghIkl-zyx57W2v1u123ew11`)
4. Obtenha seu Chat ID: envie mensagem para o bot e visite:
   `https://api.telegram.org/bot<TOKEN>/getUpdates`

### 3. Configurar GitHub Token
1. Vá para [GitHub Settings > Developer settings > Personal access tokens](https://github.com/settings/tokens)
2. Generate new token (classic)
3. Permissões: `repo`, `workflow`
4. Copie token (ex: `ghp_xxxxxxxxxxxxxxxxxxxx`)

### 4. Configurar Variáveis
```bash
# Editar .env
nano .env

# Preencher:
TELEGRAM_BOT_TOKEN=seu_token_aqui
TELEGRAM_CHAT_ID=seu_chat_id_aqui
GITHUB_TOKEN=seu_github_token_aqui
```

### 5. Iniciar Sistema
```bash
# Terminal 1 - Bot principal
npm run openhands:bot

# Terminal 2 - Webhook Telegram  
npm run openhands:webhook

# Ou usar cron automático:
crontab .ai-workspace/management/openhands-crontab.txt
```

## 📱 Comandos Telegram

- `/start` - Boas-vindas
- `/status` - Status do sistema  
- `/tasks` - Listar tarefas
- "sim" - Aprovar execução
- "não" - Cancelar

## 🔧 Teste Rápido

Crie tarefa teste:
```bash
echo "---
title: 'Teste Produção'
owner: 'USER'
status: 'pending'
created: '$(date +%Y-%m-%d)'
---
## Objetivo
Testar OpenHands em produção" > .ai-doc/data/tasks/55--backlog/test.md

npm run openhands:bot
```

## 📊 Monitoramento

```bash
# Ver logs
tail -f .ai-workspace/logs/openhands-cron.log

# Ver status
curl http://localhost:3000/status

# Health check
curl http://localhost:3000/health
```

## 🎯 Fluxo Completo

1. ✅ **Cron** busca tarefa a cada 30min
2. 📱 **Telegram** solicita aprovação  
3. 🌿 **Git** cria branch automaticamente
4. 📝 **Commit** e **push** para GitHub
5. 🔀 **Pull Request** criado
6. 📢 **Notificação** de conclusão

---

**Seu OpenHands está pronto para revolucionar a produtividade!** 🚀✨
