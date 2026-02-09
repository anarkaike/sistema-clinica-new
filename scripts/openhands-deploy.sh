#!/bin/bash

# OpenHands Production Deployment Script
# Deploy completo para ambiente de produção

echo "🚀 OpenHands Production Deployment"
echo "=================================="
echo "Data: $(date)"
echo ""

# Cores
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
BLUE='\033[0;34m'
NC='\033[0m'

PROJECT_ROOT="/root/projects/dev/sistema-clinica-new"
cd "$PROJECT_ROOT" || exit 1

# 1. Pre-flight checks
echo -e "${BLUE}🔍 Pre-flight Checks${NC}"
echo "-------------------"

# Verificar Node.js
if ! command -v node &> /dev/null; then
    echo -e "${RED}❌ Node.js não encontrado${NC}"
    exit 1
fi

# Verificar Git
if ! command -v git &> /dev/null; then
    echo -e "${RED}❌ Git não encontrado${NC}"
    exit 1
fi

# Verificar arquivos críticos
CRITICAL_FILES=(
    "scripts/openhands-bot.js"
    "scripts/openhands-webhook.js"
    "scripts/openhands-cron.sh"
    "scripts/openhands-health.js"
    "scripts/openhands-task.js"
    "scripts/openhands-performance.js"
    "scripts/openhands-backup.js"
)

for file in "${CRITICAL_FILES[@]}"; do
    if [ ! -f "$file" ]; then
        echo -e "${RED}❌ Arquivo crítico faltando: $file${NC}"
        exit 1
    fi
done

echo -e "${GREEN}✅ Pre-flight checks pass${NC}"
echo ""

# 2. Setup do ambiente
echo -e "${BLUE}⚙️ Environment Setup${NC}"
echo "----------------------"

# Instalar dependências
echo "Installing dependencies..."
npm install express dotenv node-fetch

# Configurar permissões
echo "Setting permissions..."
chmod +x scripts/*.sh

# Criar estrutura de diretórios
echo "Creating directory structure..."
mkdir -p .ai-workspace/{logs,backups}
mkdir -p .ai-doc/data/tasks/{55--backlog,33--in-dev,77--done}

echo -e "${GREEN}✅ Environment setup complete${NC}"
echo ""

# 3. Configurar variáveis de ambiente
echo -e "${BLUE}🔧 Environment Configuration${NC}"
echo "----------------------------"

if [ ! -f .env ]; then
    echo -e "${YELLOW}⚠️ .env não encontrado${NC}"
    echo "Criando template..."
    cp .env.production-openhands .env.template
    echo -e "${YELLOW}📝 Edite .env.template e renomeie para .env${NC}"
    echo "Variáveis necessárias:"
    echo "  - TELEGRAM_BOT_TOKEN=seu_token_aqui"
    echo "  - TELEGRAM_CHAT_ID=seu_chat_id_aqui"
    echo "  - GITHUB_TOKEN=seu_github_token_aqui"
else
    echo -e "${GREEN}✅ .env encontrado${NC}"
fi

echo ""

# 4. Testar componentes
echo -e "${BLUE}🧪 Component Testing${NC}"
echo "---------------------"

# Testar bot
echo "Testing OpenHands bot..."
if timeout 10 node scripts/openhands-bot.js > /dev/null 2>&1; then
    echo -e "${GREEN}✅ Bot funcionando${NC}"
else
    echo -e "${YELLOW}⚠️ Bot precisa de configuração de tokens${NC}"
fi

# Testar health monitor
echo "Testing health monitor..."
node scripts/openhands-health.js > /dev/null 2>&1
if [ $? -eq 0 ]; then
    echo -e "${GREEN}✅ Health monitor funcionando${NC}"
else
    echo -e "${RED}❌ Health monitor com erro${NC}"
fi

# Testar performance monitor
echo "Testing performance monitor..."
node scripts/openhands-performance.js collect > /dev/null 2>&1
if [ $? -eq 0 ]; then
    echo -e "${GREEN}✅ Performance monitor funcionando${NC}"
else
    echo -e "${RED}❌ Performance monitor com erro${NC}"
fi

echo ""

# 5. Setup de produção
echo -e "${BLUE}🚀 Production Setup${NC}"
echo "---------------------"

# Criar backup inicial
echo "Creating initial backup..."
node scripts/openhands-backup.js create full

# Setup do cron
echo "Setting up cron jobs..."
CRON_FILE="$PROJECT_ROOT/.ai-workspace/production-crontab.txt"

cat > "$CRON_FILE" << EOF
# OpenHands Production Cron Jobs
# Generated on $(date)

# Bot automation - a cada 30 minutos
*/30 * * * * cd $PROJECT_ROOT && ./scripts/openhands-cron.sh >> .ai-workspace/logs/cron.log 2>&1

# Performance monitoring - a cada hora
0 * * * * cd $PROJECT_ROOT && node scripts/openhands-performance.js collect >> .ai-workspace/logs/performance.log 2>&1

# Health check - a cada 15 minutos
*/15 * * * * cd $PROJECT_ROOT && node scripts/openhands-health.js >> .ai-workspace/logs/health.log 2>&1

# Backup diário as 2h da manhã
0 2 * * * cd $PROJECT_ROOT && node scripts/openhands-backup.js create full >> .ai-workspace/logs/backup.log 2>&1

# Manter webhook server ativo
*/5 * * * * cd $PROJECT_ROOT && pgrep -f "node scripts/telegram-webhook.js" > /dev/null || npm run openhands:webhook >> .ai-workspace/logs/webhook.log 2>&1

# Limpeza de logs semanal
0 3 * * 0 find $PROJECT_ROOT/.ai-workspace/logs -name "*.log" -mtime +7 -delete
EOF

echo -e "${GREEN}✅ Cron jobs configurados${NC}"
echo "Para instalar: crontab $CRON_FILE"
echo ""

# 6. Status final
echo -e "${BLUE}📊 Deployment Status${NC}"
echo "----------------------"

# Verificar status atual
echo "Current system status:"
npm run openhands:status

echo ""
echo -e "${GREEN}🎉 Deployment Complete!${NC}"
echo ""
echo -e "${BLUE}Próximos Passos:${NC}"
echo "1. Configure seu .env com tokens reais"
echo "2. Instale cron jobs: crontab $CRON_FILE"
echo "3. Inicie webhook server: npm run openhands:webhook"
echo "4. Monitore com: npm run openhands:status"
echo ""
echo -e "${GREEN}OpenHands pronto para produção! 🚀${NC}"
echo ""
echo -e "${BLUE}Documentação:${NC}"
echo "- Quick Start: OPENHANDS-QUICKSTART.md"
echo "- Full Suite: OPENHANDS-SUITE.md"
echo "- Executive Summary: OPENHANDS-EXECUTIVE-SUMMARY.md"
