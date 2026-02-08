#!/bin/bash
# scripts/vps/orchestration-smoke.sh
# Executado pelo CRON da VPS a cada hora
# Executa testes rápidos para garantir saúde mínima

PROJECT_ROOT="/var/www/sistema-clinica"
cd "$PROJECT_ROOT" || exit 1

echo "[$(date)] 💨 AI-NEXUS Smoke Check..."

# 1. Sincronizar (rápido)
git pull origin main --ff-only || echo "⚠️ Git pull falhou, usando versão atual"

# 2. Smoke Test
echo "Running: npm run test:e2e:smoke"
npm run test:e2e:smoke

STATUS=$?

if [ $STATUS -eq 0 ]; then
    echo "[$(date)] ✅ Smoke Test: PASS"
else
    echo "[$(date)] ❌ Smoke Test: FAIL"
    # Aqui poderia ter um curl para notificar um webhook de alerta
fi
