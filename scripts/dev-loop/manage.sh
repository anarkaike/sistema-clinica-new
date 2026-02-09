#!/bin/bash

# Development Loop Manager
# Script para gerenciar o ciclo de desenvolvimento

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$SCRIPT_DIR"

case "$1" in
    start)
        echo "🚀 Iniciando Development Loop..."
        pkill -f "dev-loop.js" 2>/dev/null
        sleep 2
        nohup node dev-loop.js start > dev-loop.log 2>&1 &
        sleep 3
        if pgrep -f "dev-loop.js" > /dev/null; then
            echo "✅ Development Loop iniciado com sucesso!"
            echo "📊 Status: node manage.sh status"
            echo "📋 Logs: tail -f dev-loop.log"
        else
            echo "❌ Falha ao iniciar Development Loop"
            exit 1
        fi
        ;;
        
    stop)
        echo "🛑 Parando Development Loop..."
        pkill -f "dev-loop.js"
        sleep 2
        if ! pgrep -f "dev-loop.js" > /dev/null; then
            echo "✅ Development Loop parado com sucesso!"
        else
            echo "❌ Falha ao parar Development Loop"
            exit 1
        fi
        ;;
        
    restart)
        echo "🔄 Reiniciando Development Loop..."
        "$0" stop
        sleep 2
        "$0" start
        ;;
        
    status)
        echo "🎯 DEVELOPMENT LOOP STATUS"
        echo "══════════════════════════════════════════════════"
        
        if pgrep -f "dev-loop.js" > /dev/null; then
            echo "🔄 Processo: ✅ RODANDO (PID: $(pgrep -f "dev-loop.js"))"
        else
            echo "🔄 Processo: ❌ PARADO"
        fi
        
        echo ""
        echo "📊 Filas:"
        node -e "
        const Redis = require('ioredis');
        const config = require('./config');
        const redis = new Redis(config.redis);
        Promise.all([
          redis.llen('dev-loop:tasks'),
          redis.llen('dev-loop:results'),
          redis.llen('dev-loop:deployments'),
          redis.llen('dev-loop:gates')
        ]).then(([t, r, d, g]) => {
          console.log(\`   📝 Tasks: \${t}\`);
          console.log(\`   ✅ Results: \${r}\`);
          console.log(\`   🚀 Deployments: \${d}\`);
          console.log(\`   🚦 Gates: \${g}\`);
          redis.quit();
        }).catch(() => {
          console.log('   ❌ Redis não disponível');
        });
        "
        ;;
        
    logs)
        echo "📋 Logs em tempo real (Ctrl+C para sair):"
        tail -f dev-loop.log
        ;;
        
    test)
        echo "🧪 Executando teste rápido..."
        node demo-turbo.js
        ;;
        
    dashboard)
        echo "📊 Iniciando dashboard..."
        node dashboard.js
        ;;
        
    clean)
        echo "🧹 Limpando filas do Redis..."
        node -e "
        const Redis = require('ioredis');
        const config = require('./config');
        const redis = new Redis(config.redis);
        Promise.all([
          redis.del('dev-loop:tasks'),
          redis.del('dev-loop:results'),
          redis.del('dev-loop:deployments'),
          redis.del('dev-loop:gates')
        ]).then(() => {
          console.log('✅ Filas limpas com sucesso!');
          redis.quit();
        }).catch(console.error);
        "
        ;;
        
    *)
        echo "Development Loop Manager"
        echo ""
        echo "Uso: $0 {start|stop|restart|status|logs|test|dashboard|clean}"
        echo ""
        echo "Comandos:"
        echo "  start     - Inicia o Development Loop"
        echo "  stop      - Para o Development Loop"
        echo "  restart   - Reinicia o Development Loop"
        echo "  status    - Mostra status atual"
        echo "  logs      - Ver logs em tempo real"
        echo "  test      - Executa teste rápido"
        echo "  dashboard - Abre dashboard de monitoramento"
        echo "  clean     - Limpa filas do Redis"
        echo ""
        echo "Exemplos:"
        echo "  $0 start    # Inicia sistema"
        echo "  $0 status   # Ver status"
        echo "  $0 logs     # Ver logs"
        exit 1
        ;;
esac