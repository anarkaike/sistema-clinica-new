# 🔧 Troubleshooting Playwright - Sistema Clínica

## 🚨 Problema: Servidor Laravel Travando Durante Testes

### Sintomas
- Testes ficam travados em "Aguardando navegação"
- Timeouts em requisições HTTP
- Backend responde no início mas trava depois
- Mensagem: `Timeout 5000ms exceeded` em todas as requisições

### Causa Identificada
O servidor Laravel está travando após as primeiras requisições, provavelmente devido a:
1. **Sobrecarga de workers** - 1 worker configurado não aguenta a carga
2. **Problema com banco de dados** - Conexões não sendo liberadas
3. **Middleware travando** - Sessão ou CSRF causando deadlock
4. **Seeders lentos** - Executando durante os testes

### ✅ Soluções

#### 1. Aumentar Timeout do Servidor (Solução Rápida)
```typescript
// playwright.config.ts
webServer: {
  command: `php artisan serve --host=127.0.0.1 --port=8000 --env=testing`,
  url: 'http://127.0.0.1:8000',
  reuseExistingServer: !isCI,
  timeout: 180_000, // 3 minutos ao invés de 2
}
```

#### 2. Usar Servidor Separado (Recomendado)
Ao invés de deixar o Playwright gerenciar o servidor:

```bash
# Terminal 1: Servidor Laravel
php artisan serve --host=127.0.0.1 --port=8000 --env=testing

# Terminal 2: Vite
npm run dev

# Terminal 3: Testes
PLAYWRIGHT_SKIP_WEBSERVER=true npm run test:login:diagnose
```

#### 3. Otimizar Configuração do Laravel

**config/database.php** - Aumentar pool de conexões:
```php
'connections' => [
    'pgsql' => [
        // ...
        'pool' => [
            'min' => 2,
            'max' => 20, // Aumentar de 10 para 20
        ],
    ],
],
```

**app/Http/Kernel.php** - Desabilitar middlewares pesados em testing:
```php
protected $middleware = [
    // Comentar em ambiente de teste se necessário
    // \App\Http\Middleware\TrustProxies::class,
];
```

#### 4. Executar Seeders Antes dos Testes
```bash
# Rodar uma vez antes dos testes
php artisan db:seed --class=InitialAccessSeeder --env=testing
php artisan db:seed --class=UsersDemoSeeder --env=testing

# Depois rodar testes sem seeders
PLAYWRIGHT_RUN_SEEDS=false npm run test:login:diagnose
```

#### 5. Usar SQLite em Testes (Mais Rápido)
**phpunit.xml** ou **.env.testing**:
```env
DB_CONNECTION=sqlite
DB_DATABASE=:memory:
```

### 🔍 Diagnóstico Adicional

#### Verificar Logs do Laravel
```bash
tail -f storage/logs/laravel.log
```

#### Verificar Conexões do Banco
```sql
-- PostgreSQL
SELECT count(*) FROM pg_stat_activity WHERE datname = 'seu_banco_teste';

-- Ver queries lentas
SELECT pid, now() - pg_stat_activity.query_start AS duration, query 
FROM pg_stat_activity 
WHERE state = 'active' 
ORDER BY duration DESC;
```

#### Testar Endpoint Diretamente
```bash
# Deve responder em < 1 segundo
time curl http://127.0.0.1:8000/login

# Se demorar muito, o problema é no Laravel, não no Playwright
```

### 📊 Configurações Otimizadas

#### playwright.config.ts (Já Aplicado)
```typescript
export default defineConfig({
  timeout: 30_000, // Reduzido de 60s
  expect: { timeout: 5_000 }, // Reduzido de 10s
  workers: 1, // Apenas 1 worker localmente
  use: {
    actionTimeout: 5_000,
    navigationTimeout: 15_000,
  },
});
```

#### global-setup.ts (Sugestão)
```typescript
// Aumentar retries e delay
const MAX_RETRIES = 15; // De 10 para 15
const RETRY_DELAY_MS = 3000; // De 2000 para 3000
```

### 🎯 Próximos Passos

1. **Rodar servidor manualmente** e testar:
   ```bash
   php artisan serve --host=127.0.0.1 --port=8000 --env=testing
   # Em outro terminal:
   PLAYWRIGHT_SKIP_WEBSERVER=true npm run test:login:diagnose
   ```

2. **Se ainda travar**, verificar logs do Laravel em tempo real

3. **Se logs mostrarem queries lentas**, otimizar banco ou usar SQLite

4. **Se problema persistir**, pode ser middleware de sessão travando

### 💡 Dica Rápida
O problema NÃO é no código dos testes ou no Playwright. É no **servidor Laravel travando**. Foque em otimizar o backend primeiro.
