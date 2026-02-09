#!/bin/bash

# OpenHands Production Setup Script
# Configura ambiente completo para produção

echo "🚀 OpenHands Production Setup"
echo "================================"

# Cores para output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

PROJECT_ROOT="/root/projects/dev/sistema-clinica-new"
cd "$PROJECT_ROOT" || exit 1

# 1. Verificar dependências
echo -e "${BLUE}📦 Verificando dependências...${NC}"
if ! command -v node &> /dev/null; then
    echo -e "${RED}❌ Node.js não encontrado${NC}"
    exit 1
fi

if ! command -v git &> /dev/null; then
    echo -e "${RED}❌ Git não encontrado${NC}"
    exit 1
fi

echo -e "${GREEN}✅ Dependências OK${NC}"

# 2. Instalar dependências Node
echo -e "${BLUE}📦 Instalando dependências Node.js...${NC}"
npm install express dotenv node-fetch

# 3. Configurar permissões
echo -e "${BLUE}🔧 Configurando permissões...${NC}"
chmod +x scripts/openhands-cron.sh

# 4. Criar estrutura de diretórios
echo -e "${BLUE}📁 Criando estrutura de diretórios...${NC}"
mkdir -p .ai-workspace/logs
mkdir -p .ai-workspace/backups
mkdir -p .ai-doc/data/tasks/55--backlog
mkdir -p .ai-doc/data/tasks/22--get-a-new-task
mkdir -p .ai-doc/data/tasks/33--in-dev
mkdir -p .ai-doc/data/tasks/77--done

# 5. Setup do ambiente
echo -e "${BLUE}⚙️ Configurando ambiente...${NC}"
if [ ! -f .env ]; then
    echo -e "${YELLOW}⚠️ .env não encontrado. Use .env.production-openhands como template${NC}"
    cp .env.production-openhands .env.template
    echo -e "${YELLOW}📝 Edite .env.template e renomeie para .env${NC}"
else
    echo -e "${GREEN}✅ .env encontrado${NC}"
fi

# 6. Testar bot
echo -e "${BLUE}🧪 Testando OpenHands bot...${NC}"
if timeout 10 node scripts/openhands-bot.js > /dev/null 2>&1; then
    echo -e "${GREEN}✅ Bot funcionando${NC}"
else
    echo -e "${YELLOW}⚠️ Bot precisa de configuração de tokens${NC}"
fi

# 7. Setup do cron
echo -e "${BLUE}⏰ Configurando cron jobs...${NC}"
echo -e "${YELLOW}Adicione ao seu crontab:${NC}"
echo "*/30 * * * * cd $PROJECT_ROOT && ./scripts/openhands-cron.sh"
echo "*/5 * * * * cd $PROJECT_ROOT && pgrep -f 'node scripts/telegram-webhook.js' > /dev/null || npm run openhands:webhook &"

# 8. Resumo
echo -e "${GREEN}🎉 Setup concluído!${NC}"
echo -e "${BLUE}Próximos passos:${NC}"
echo -e "1. Configure seu .env com tokens reais"
echo -e "2. Crie um bot Telegram: https://t.me/BotFather"
echo -e "3. Configure webhook público (ngrok para testes)"
echo -e "4. Execute: npm run openhands:bot"
echo -e "5. Execute: npm run openhands:webhook"

echo -e "${GREEN}OpenHands pronto para produção! 🚀${NC}"
