#!/bin/bash
# scripts/vps/orchestration-nightly.sh
# Executado pelo CRON da VPS toda meia-noite
# Sincroniza com AI-NEXUS (Git) e executa rotinas pesadas

PROJECT_ROOT="/var/www/sistema-clinica"
cd "$PROJECT_ROOT" || exit 1

echo "[$(date)] 📥 AI-NEXUS Sync (Nightly)..."

# 1. Sincronizar estado (GitOps)
# Assume que a VPS tem chave SSH configurada para pull
git fetch origin main
git reset --hard origin/main
# Opcional: git pull origin main --rebase

# 2. Atualizar dependências se necessário
if [ -f "composer.lock" ]; then
    composer install --no-interaction --no-dev --optimize-autoloader
fi

# 3. Executar Workflow Nightly definido no manifesto
echo "[$(date)] 🚀 Executando Workflow: Nightly Quality..."

# Testes Paralelos
echo "Running: composer test:parallel"
composer test:parallel || echo "❌ Falha em test:parallel"

# Coverage
echo "Running: npm run test:coverage"
npm run test:coverage || echo "❌ Falha em test:coverage"

# E2E Completo
echo "Running: npm run test:e2e:auth:full"
npm run test:e2e:auth:full || echo "❌ Falha em test:e2e:auth:full"

echo "[$(date)] ✅ Nightly Cycle Completed."
