#!/usr/bin/env bash
# Script de Bootstrap para VPS - Sistema Clínica
# Versão: 1.0 (GitOps Ready)
# Autor: AI-NEXUS
# Uso: bash scripts/vps-bootstrap.sh [branch]

BRANCH=${1:-main}
APP_DIR="/var/www/sistema-clinica"
LOG_FILE="/var/log/ai-nexus-bootstrap.log"

echo "[$(date)] Iniciando Bootstrap do Sistema Clínica (Branch: $BRANCH)..." | tee -a $LOG_FILE

# 1. Setup Básico de Diretórios
if [ ! -d "$APP_DIR" ]; then
    echo "[$(date)] Clonando repositório..." | tee -a $LOG_FILE
    git clone https://github.com/seu-repo/sistema-clinica.git $APP_DIR
else
    echo "[$(date)] Atualizando repositório..." | tee -a $LOG_FILE
    cd $APP_DIR
    git fetch origin
    git checkout $BRANCH
    git pull origin $BRANCH
fi

# 2. Configuração do Ambiente de AI (Workspace)
mkdir -p $APP_DIR/.ai-workspace/management
mkdir -p $APP_DIR/.ai-workspace/logs

# 3. Dependências e Build (Otimizado para Produção/VPS)
cd $APP_DIR

echo "[$(date)] Instalando dependências PHP..." | tee -a $LOG_FILE
composer install --no-dev --prefer-dist --optimize-autoloader --no-interaction

echo "[$(date)] Instalando dependências Node..." | tee -a $LOG_FILE
npm ci
npm run build

# 4. Configuração de Cronjobs (Auto-Sync)
# Remove crons antigos do projeto e adiciona os novos
crontab -l | grep -v "sistema-clinica" > current_cron
cat .ai-workspace/management/crontab.sample | grep "VPS" -A 10 | grep -v "VPS" >> current_cron
crontab current_cron
rm current_cron

echo "[$(date)] Cronjobs atualizados com sucesso." | tee -a $LOG_FILE

# 5. Health Check
echo "[$(date)] Executando Smoke Test..." | tee -a $LOG_FILE
npm run test:e2e:smoke

echo "[$(date)] Bootstrap Concluído! 🚀" | tee -a $LOG_FILE
