# OpenHands Environment Variables
# Adicione estas variáveis ao seu arquivo .env existente

# Telegram Bot Configuration
TELEGRAM_BOT_TOKEN=123456:ABC-DEF1234ghIkl-zyx57W2v1u123ew11
TELEGRAM_CHAT_ID=123456789
TELEGRAM_WEBHOOK_SECRET=sua_chave_secreta_aqui
TELEGRAM_WEBHOOK_PORT=3000

# GitHub Configuration
GITHUB_TOKEN=ghp_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
REPO_OWNER=anarkaike
REPO_NAME=sistema-clinica-new

# OpenHands Configuration
OPENHANDS_ENABLED=true
OPENHANDS_AUTO_APPROVE=false

# Webhook Configuration (opcional)
WEBHOOK_URL=https://seu-dominio.com/webhook
WEBHOOK_SECRET=sua_chave_webhook

# Logging
OPENHANDS_LOG_LEVEL=info
OPENHANDS_LOG_FILE=.ai-workspace/logs/openhands.log

# ==========================================
# INSTRUÇÕES:
# 
# 1. Copie as variáveis acima e cole no final do seu .env
# 2. Substitua os valores placeholder pelos tokens reais:
#    - TELEGRAM_BOT_TOKEN: Token do @BotFather
#    - TELEGRAM_CHAT_ID: Seu ID de chat no Telegram
#    - GITHUB_TOKEN: Token pessoal do GitHub com permissões de repo
#
# 3. Salve o arquivo .env
# 4. Execute: npm run openhands:bot
# ==========================================
