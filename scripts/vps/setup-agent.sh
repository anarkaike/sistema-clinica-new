#!/bin/bash
# scripts/vps/setup-agent.sh
# Script para "bootstrapar" o Agente VPS que responde ao AI-NEXUS
# Execute este script NA VPS uma única vez.

set -e

# Configuração
PROJECT_ROOT="/var/www/sistema-clinica"
AI_WORKSPACE="$PROJECT_ROOT/.ai-workspace"
LOG_DIR="$AI_WORKSPACE/logs/agent-vps"
USER="www-data" # Ajuste conforme necessário

echo "🌐 AI-NEXUS VPS Agent Setup"
echo "=============================="

# 1. Garantir diretórios
echo "📂 Criando estrutura de logs..."
mkdir -p "$LOG_DIR"
chmod -R 775 "$AI_WORKSPACE/logs"

# 2. Instalar dependências de sistema (se necessário)
# echo "📦 Verificando dependências..."
# command -v git >/dev/null 2>&1 || apt-get install -y git
# command -v php >/dev/null 2>&1 || apt-get install -y php8.2-cli

# 3. Configurar Cronjobs (Sincronização com AI-NEXUS)
echo "⏰ Configurando Cronjobs..."

# Backup do crontab atual
crontab -l > mycron.backup 2>/dev/null || true

# Adicionar jobs do AI-NEXUS se não existirem
# Job 1: Nightly Quality (00:00)
if ! grep -q "orchestration-nightly.sh" mycron.backup; then
    echo "0 0 * * * $PROJECT_ROOT/scripts/vps/orchestration-nightly.sh >> $LOG_DIR/nightly.log 2>&1" >> mycron.backup
fi

# Job 2: Hourly Smoke (xx:30) - Para checagem rápida
if ! grep -q "orchestration-smoke.sh" mycron.backup; then
    echo "30 * * * * $PROJECT_ROOT/scripts/vps/orchestration-smoke.sh >> $LOG_DIR/smoke.log 2>&1" >> mycron.backup
fi

# Aplicar novo crontab
crontab mycron.backup
rm mycron.backup

echo "✅ Agente VPS Configurado!"
echo "   - Logs: $LOG_DIR"
echo "   - Cron: Nightly & Hourly checks ativos"
echo "   - Agora o AI-NEXUS (via Git) comanda este servidor."
