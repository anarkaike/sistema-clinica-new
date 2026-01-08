#!/bin/bash

# Script para iniciar servidor de testes manualmente
# Isso evita que o Playwright gerencie o servidor e cause deadlocks

set -e

echo "🚀 Iniciando servidor de testes..."
echo ""

# Verificar se porta 8000 está livre
if lsof -Pi :8000 -sTCP:LISTEN -t >/dev/null 2>&1; then
    echo "⚠️  Porta 8000 já está em uso. Matando processo..."
    lsof -ti:8000 | xargs kill -9 2>/dev/null || true
    sleep 2
fi

# Verificar se porta 5173 (Vite) está livre
if lsof -Pi :5173 -sTCP:LISTEN -t >/dev/null 2>&1; then
    echo "⚠️  Porta 5173 já está em uso. Matando processo..."
    lsof -ti:5173 | xargs kill -9 2>/dev/null || true
    sleep 2
fi

echo "📦 Executando seeders..."
php artisan db:seed --class=InitialAccessSeeder --env=testing --force
php artisan db:seed --class=UsersDemoSeeder --env=testing --force

echo ""
echo "✅ Servidor pronto!"
echo ""
echo "🌐 Backend: http://127.0.0.1:8000"
echo "⚡ Vite: http://127.0.0.1:5173"
echo ""
echo "📝 Para rodar os testes, abra outro terminal e execute:"
echo "   PLAYWRIGHT_SKIP_WEBSERVER=true npm run test:login:diagnose"
echo ""
echo "🛑 Para parar os servidores, pressione Ctrl+C"
echo ""

# Iniciar Vite em background
echo "⚡ Iniciando Vite..."
npm run dev > /tmp/vite-test.log 2>&1 &
VITE_PID=$!

# Aguardar Vite iniciar
sleep 3

# Iniciar Laravel
echo "🐘 Iniciando Laravel..."
php artisan serve --host=127.0.0.1 --port=8000 --env=testing &
LARAVEL_PID=$!

# Aguardar Laravel iniciar
sleep 2

echo ""
echo "✅ Servidores iniciados!"
echo "   Laravel PID: $LARAVEL_PID"
echo "   Vite PID: $VITE_PID"
echo ""

# Trap para matar processos ao sair
trap "echo ''; echo '🛑 Parando servidores...'; kill $LARAVEL_PID $VITE_PID 2>/dev/null; exit" INT TERM

# Manter script rodando
wait
