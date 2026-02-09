#!/bin/bash

# OpenHands Monitoring Script
# Verifica status do sistema e gera relatório

echo "🤖 OpenHands System Status"
echo "========================="
echo "Data: $(date)"
echo ""

# Cores
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
BLUE='\033[0;34m'
NC='\033[0m'

PROJECT_ROOT="/root/projects/dev/sistema-clinica-new"
cd "$PROJECT_ROOT"

# Contar tarefas
BACKLOG_COUNT=$(find .ai-doc/data/tasks/55--backlog -name "*.md" 2>/dev/null | wc -l)
INDEV_COUNT=$(find .ai-doc/data/tasks/33--in-dev -name "*.md" 2>/dev/null | wc -l)
DONE_COUNT=$(find .ai-doc/data/tasks/77--done -name "*.md" 2>/dev/null | wc -l)

echo -e "${BLUE}📊 Status das Tarefas:${NC}"
echo -e "  📋 Backlog: ${YELLOW}$BACKLOG_COUNT${NC}"
echo -e "  🔄 Em Desenvolvimento: ${YELLOW}$INDEV_COUNT${NC}"
echo -e "  ✅ Concluídas: ${GREEN}$DONE_COUNT${NC}"
echo ""

# Verificar processos
echo -e "${BLUE}🤖 Processos OpenHands:${NC}"
if pgrep -f "node scripts/openhands-bot.js" > /dev/null; then
    echo -e "  ✅ Bot Principal: ${GREEN}Rodando${NC}"
else
    echo -e "  ❌ Bot Principal: ${RED}Parado${NC}"
fi

if pgrep -f "node scripts/telegram-webhook.js" > /dev/null; then
    echo -e "  ✅ Webhook Telegram: ${GREEN}Rodando${NC}"
else
    echo -e "  ❌ Webhook Telegram: ${RED}Parado${NC}"
fi
echo ""

# Verificar logs recentes
echo -e "${BLUE}📋 Logs Recentes:${NC}"
if [ -f ".ai-workspace/logs/openhands-cron.log" ]; then
    echo "Últimas 3 linhas do log:"
    tail -n 3 .ai-workspace/logs/openhands-cron.log | sed 's/^/  /'
else
    echo -e "  ${YELLOW}Nenhum log encontrado${NC}"
fi
echo ""

# Status Git
echo -e "${BLUE}🌿 Status Git:${NC}"
echo "Branch atual: $(git branch --show-current)"
echo "Commits recentes:"
git log --oneline -3 | sed 's/^/  /'
echo ""

# Próxima tarefa
echo -e "${BLUE}🎯 Próxima Ação:${NC}"
if [ $BACKLOG_COUNT -gt 0 ]; then
    echo -e "  ✅ ${GREEN}Tarefas disponíveis para processamento${NC}"
    echo "  Execute: npm run openhands:bot"
else
    echo -e "  ⏸️ ${YELLOW}Nenhuma tarefa no backlog${NC}"
fi

echo ""
echo -e "${GREEN}OpenHands System Status - Completo! 🚀${NC}"
