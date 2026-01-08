#!/bin/bash
# Roda um grupo de testes Playwright garantindo servidores ativos.
# Suporta modo SQLite (rápido) ou Postgres.
# Uso: scripts/test/run-e2e-group.sh "<playwright args>"
#
# Variáveis de ambiente:
#   USE_SQLITE=1       → Usa SQLite ao invés de Postgres (mais rápido)
#   FRESH_DB=1         → Força migrate:fresh --seed (recria base do zero)
#   SQLITE_PATH=...    → Caminho do arquivo SQLite (default: /tmp/clinic-playwright.sqlite)
#
# Comportamento padrão:
#   - Se base SQLite já existe e tem tabela 'users', reutiliza (não roda migrate)
#   - Se FRESH_DB=1, sempre recria a base
#   - Se base não existe ou está vazia, roda migrate:fresh --seed

set -e

PORT_BACKEND=8000
PORT_VITE=5173
BACKEND_PID=""
VITE_PID=""
STARTED_BACKEND=0
STARTED_VITE=0

# Configuração opcional para SQLite rápido
USE_SQLITE=${USE_SQLITE:-0}
FRESH_DB=${FRESH_DB:-0}
SQLITE_PATH=${SQLITE_PATH:-/tmp/clinic-playwright.sqlite}

is_listening() {
  lsof -Pi :"$1" -sTCP:LISTEN -t >/dev/null 2>&1
}

# Verifica se base SQLite está montada (tem tabela users)
is_db_ready() {
  if [ ! -f "$SQLITE_PATH" ]; then
    return 1
  fi
  # Checa se tabela users existe
  sqlite3 "$SQLITE_PATH" "SELECT 1 FROM users LIMIT 1;" >/dev/null 2>&1
}

cleanup() {
  echo ""
  if [ "$STARTED_BACKEND" -eq 1 ] && [ -n "$BACKEND_PID" ]; then
    echo "🛑 Parando Laravel (PID $BACKEND_PID)..."
    kill "$BACKEND_PID" >/dev/null 2>&1 || true
  fi
  if [ "$STARTED_VITE" -eq 1 ] && [ -n "$VITE_PID" ]; then
    echo "🛑 Parando Vite (PID $VITE_PID)..."
    kill "$VITE_PID" >/dev/null 2>&1 || true
  fi
}
trap cleanup EXIT

if [ "$USE_SQLITE" -eq 1 ]; then
  export DB_CONNECTION=sqlite
  export DB_DATABASE="$SQLITE_PATH"
  echo "⚡ Modo rápido: SQLite em $SQLITE_PATH"

  if [ "$FRESH_DB" -eq 1 ]; then
    echo "🔄 FRESH_DB=1 → Recriando base do zero..."
    rm -f "$SQLITE_PATH"
  fi
fi

if ! is_listening "$PORT_VITE"; then
  echo "🚀 Iniciando Vite (porta $PORT_VITE)..."
  npm run dev -- --host --port=$PORT_VITE >/tmp/vite-playwright.log 2>&1 &
  VITE_PID=$!
  STARTED_VITE=1
  sleep 2
else
  echo "✅ Vite já está rodando (porta $PORT_VITE)."
fi

if ! is_listening "$PORT_BACKEND"; then
  echo "🚀 Iniciando Laravel (porta $PORT_BACKEND, env=testing)..."
  php artisan serve --host=127.0.0.1 --port=$PORT_BACKEND --env=testing >/tmp/laravel-playwright.log 2>&1 &
  BACKEND_PID=$!
  STARTED_BACKEND=1
  sleep 3
else
  echo "✅ Laravel já está rodando (porta $PORT_BACKEND)."
fi

# Se SQLite, verificar se precisa preparar base
if [ "$USE_SQLITE" -eq 1 ]; then
  if is_db_ready; then
    echo "✅ Base SQLite já está montada. Reutilizando..."
  else
    echo "🗄️  Base SQLite não encontrada ou vazia. Migrando e populando..."
    php artisan migrate:fresh --seed --env=testing >/tmp/laravel-playwright-migrate.log 2>&1
  fi
fi

# Verificar prontidão do backend
for i in {1..10}; do
  if curl -s -o /dev/null --max-time 2 http://127.0.0.1:$PORT_BACKEND/login; then
    echo "✅ Backend pronto."
    break
  fi
  echo "⏳ Aguardando backend... ($i/10)" && sleep 1
  if [ $i -eq 10 ]; then
    echo "❌ Backend não respondeu." && exit 1
  fi
done

# Rodar testes
PLAYWRIGHT_SKIP_WEBSERVER=true npx playwright test "$@"
