#!/bin/bash

# OpenHands Automation Cron Script
# Executado a cada 30 minutos para buscar e executar tarefas automaticamente

PROJECT_ROOT="/root/projects/dev/sistema-clinica-new"
LOG_FILE="$PROJECT_ROOT/.ai-workspace/logs/openhands-cron.log"
BOT_SCRIPT="$PROJECT_ROOT/scripts/openhands-bot.js"

# Criar diretório de logs se não existir
mkdir -p "$(dirname "$LOG_FILE")"

# Função de log
log() {
    echo "[$(date '+%Y-%m-%d %H:%M:%S')] $1" | tee -a "$LOG_FILE"
}

# Iniciar execução
log "🚀 Iniciando OpenHands automation cron..."

# Verificar se Node.js está disponível
if ! command -v node &> /dev/null; then
    log "❌ Node.js não encontrado"
    exit 1
fi

# Verificar se o bot script existe
if [ ! -f "$BOT_SCRIPT" ]; then
    log "❌ Bot script não encontrado em $BOT_SCRIPT"
    exit 1
fi

# Entrar no diretório do projeto
cd "$PROJECT_ROOT" || {
    log "❌ Falha ao acessar diretório $PROJECT_ROOT"
    exit 1
}

# Verificar se já existe uma execução em andamento
PID_FILE="$PROJECT_ROOT/.ai-workspace/openhands.pid"
if [ -f "$PID_FILE" ]; then
    PID=$(cat "$PID_FILE")
    if ps -p "$PID" > /dev/null 2>&1; then
        log "⏳ OpenHands já está em execução (PID: $PID)"
        exit 0
    else
        log "🧹 Limpando PID file antigo"
        rm -f "$PID_FILE"
    fi
fi

# Salvar PID atual
echo $$ > "$PID_FILE"

# Executar o bot
log "🤖 Executando OpenHands bot..."
node "$BOT_SCRIPT" 2>&1 | tee -a "$LOG_FILE"
EXIT_CODE=${PIPESTATUS[0]}

# Limpar PID file
rm -f "$PID_FILE"

# Log final
if [ $EXIT_CODE -eq 0 ]; then
    log "✅ OpenHands automation concluída com sucesso"
else
    log "❌ OpenHands automation falhou (exit code: $EXIT_CODE)"
fi

# Manter apenas últimos 1000 lines do log
tail -n 1000 "$LOG_FILE" > "$LOG_FILE.tmp" && mv "$LOG_FILE.tmp" "$LOG_FILE"

exit $EXIT_CODE
