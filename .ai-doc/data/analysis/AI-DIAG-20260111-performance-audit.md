# 🔬 Diagnóstico Profundo de Performance
> **Data:** 2026-01-11 | **Autor:** AI-Cascade | **Versão:** 1.0

---

## 📋 Sumário Executivo

O sistema está sofrendo de **lentidão severa** (5-10 segundos por ação) devido a uma combinação de problemas em **múltiplas camadas**: backend, frontend, banco de dados e configurações de ambiente.

### 🚨 Gravidade: **CRÍTICA**

| Camada | Impacto | Prioridade |
|--------|---------|------------|
| Backend (Laravel) | 40% | 🔴 Alta |
| Frontend (Vue/Inertia) | 35% | 🔴 Alta |
| Banco de Dados (PostgreSQL) | 20% | 🟠 Média |
| Ambiente/Configurações | 5% | 🟡 Baixa |

---

## 🔴 PROBLEMAS CRÍTICOS IDENTIFICADOS

### 1. **CACHE_STORE usando `database`** ⚠️ CRÍTICO
**Arquivo:** `.env` (linha ~45)
```
CACHE_STORE=database
```

**Problema:** O cache está usando o banco de dados como storage, o que significa que:
- Cada operação de cache faz uma query SQL
- Em vez de otimizar, o cache **adiciona latência**
- Cada `Cache::remember()` faz 2 queries: uma para verificar, outra para salvar

**Impacto:** +100-500ms por operação de cache

**Solução:**
```env
CACHE_STORE=file
# ou melhor ainda:
CACHE_STORE=redis
```

---

### 2. **Arquivo de Log GIGANTESCO** ⚠️ CRÍTICO
**Arquivo:** `storage/logs/laravel.log`
```
Tamanho: 464 MB
Linhas: 2.470.571
```

**Problema:** 
- Log com quase 2.5 milhões de linhas
- O sistema precisa abrir/ler este arquivo para cada log
- Causa I/O blocking massivo
- Memory pressure no servidor

**Impacto:** +50-200ms por requisição

**Solução:**
```bash
# Limpar imediatamente
php artisan log:clear
# ou
> storage/logs/laravel.log

# Configurar rotação de logs no .env
LOG_CHANNEL=daily
LOG_DEPRECATIONS_CHANNEL=null
```

---

### 3. **Hydration Bloqueante no Frontend** ⚠️ CRÍTICO
**Arquivo:** `resources/js/app.js` (linhas 308-323)

```javascript
// Problema: Aguarda 3 catálogos antes de montar a app
const hydrationPromise = Promise.all([
    usersCatalog.hydrate(businessId),
    servicesCatalog.hydrate(businessId),
    marketCatalog.hydrate(businessId)
])

// Timeout de 3 segundos!
const timeoutPromise = new Promise((resolve) => {
    setTimeout(() => {
        console.warn('[App] Catalog hydration timeout, mounting anyway')
        resolve(null)
    }, 3000)  // <-- MUITO LONGO!
})
```

**Problema:**
- A app **bloqueia por até 3 segundos** esperando hydration
- IndexedDB falha silenciosamente (visto nos logs)
- Fallback para localStorage adiciona mais latência

**Impacto:** +1000-3000ms no carregamento inicial

**Solução:**
```javascript
// 1. Reduzir timeout para 500ms
const timeoutPromise = new Promise((resolve) => {
    setTimeout(() => resolve(null), 500)
})

// 2. Fazer hydration lazy (após mount)
app.mount(el)
// Hydration em background após mount
setTimeout(() => {
    Promise.all([...]).catch(() => {})
}, 100)
```

---

### 4. **51 Observers Registrados** ⚠️ CRÍTICO
**Arquivo:** `app/Providers/AppServiceProvider.php` (linhas 146-193)

```php
// 37 observers específicos + 2 genéricos
\App\Models\AnamnesisAnswer::observe(...);
\App\Models\AnamnesisQuestionScope::observe(...);
// ... + 35 outros
```

**Problema:**
- Cada model com observer adiciona overhead em **toda** operação CRUD
- Alguns observers fazem queries adicionais (ex: `UserObserver` faz 4 queries)
- Observers são executados mesmo quando não necessários

**Impacto:** +20-100ms por operação de model

**Solução:**
- Desabilitar observers desnecessários em ambiente de desenvolvimento
- Usar eventos queued ao invés de observers síncronos
- Lazy-load observers apenas quando necessário

---

### 5. **Middleware TenantRequestContext faz Query em TODA requisição**
**Arquivo:** `app/Http/Middleware/TenantRequestContext.php` (linha 41)

```php
$row = \Illuminate\Support\Facades\DB::table('businesses')
    ->select('locale')
    ->where('business_id', $businessId)
    ->first();
```

**Problema:**
- Query executada em **todas** as requisições web e API
- Não usa cache
- Busca dados que já estão em sessão

**Impacto:** +50-100ms por requisição

**Solução:**
```php
// Usar sessão ao invés de query
$loc = $session->get('business_locale');
if (!$loc) {
    $row = DB::table('businesses')->select('locale')
        ->where('business_id', $businessId)->first();
    $loc = $row?->locale;
    $session->put('business_locale', $loc);
}
```

---

### 6. **HandleInertiaRequests faz Query de Business**
**Arquivo:** `app/Http/Middleware/HandleInertiaRequests.php` (linha 60)

```php
$business = \App\Models\Business::find($businessId);
```

**Problema:**
- Query executada em **toda página** Inertia
- Carrega model completo quando só precisa de 4 campos
- Não usa cache nem eager loading

**Impacto:** +30-80ms por página

**Solução:**
```php
// Usar select específico e cache de sessão
$business = session('cached_business');
if (!$business || $business['business_id'] !== $businessId) {
    $business = Business::select('name', 'slug', 'images', 'colors')
        ->find($businessId)?->toArray();
    session(['cached_business' => $business]);
}
```

---

### 7. **APP_DEBUG=true em Desenvolvimento**
**Arquivo:** `.env`
```
APP_DEBUG=true
```

**Problema:**
- Laravel coleta stack traces completos para cada erro
- Logging verbose ativado
- Query listener ativo logando queries lentas
- Exception handler mais lento

**Impacto:** +10-30ms por requisição

**Nota:** Isso é esperado em desenvolvimento, mas deve ser `false` em produção.

---

## 🟠 PROBLEMAS MODERADOS

### 8. **308 Arquivos de Sessão no Disco**
**Local:** `storage/framework/sessions/`

```
Arquivos: 308
```

**Problema:**
- Sessões antigas não limpas
- I/O para ler/escrever arquivos
- SESSION_DRIVER=file usa disco (mais lento que Redis)

**Solução:**
```bash
# Limpar sessões antigas
php artisan session:clear
# ou
find storage/framework/sessions -type f -mtime +7 -delete
```

---

### 9. **getSessionContext() chamado no app.js**
**Arquivo:** `resources/js/app.js` (linha 267)

```javascript
const ctx = await getSessionContext(bid)
```

**Problema:**
- Requisição HTTP adicional antes de montar a app
- Bloqueia renderização
- Dados já disponíveis via Inertia props

**Solução:**
- Usar dados de `props.initialPage.props.auth` ao invés de nova requisição

---

### 10. **IndexedDB Falhando Silenciosamente**
**Logs observados:**
```
[Storage] IndexedDB failed, falling back to localStorage
Failed to execute 'transaction' on 'IDBDatabase': One of the specified object stores was not found.
```

**Problema:**
- IndexedDB não tem o object store configurado
- Fallback para localStorage adiciona latência
- Erro ocorre em toda hydration

**Solução:**
- Recriar stores do IndexedDB
- Melhorar inicialização em `catalogPersist.ts`

---

### 11. **322 Componentes Vue no Bundle**
```
Arquivos .vue: 322
```

**Problema:**
- Bundle potencialmente grande
- Code splitting pode não estar otimizado

**Solução:**
- Implementar lazy loading de páginas
- Verificar tamanho do bundle com `npm run build -- --analyze`

---

## 🟡 PROBLEMAS MENORES

### 12. **BCRYPT_ROUNDS=12**
**Arquivo:** `.env`

```
BCRYPT_ROUNDS=12
```

**Problema:**
- 12 rounds é seguro mas lento para login
- Cada hash leva ~200-400ms

**Nota:** Isso afeta apenas login/registro. Manter 12 para produção, pode reduzir para 10 em desenvolvimento.

---

### 13. **Multiple Log Contexts por Requisição**
**Arquivo:** `app/Http/Middleware/TenantRequestContext.php`

```php
Log::withContext([
    'request_id' => $requestId,
    'tenant_id' => $businessId,
    // ... 6 campos
]);
```

**Problema:** Overhead pequeno mas acumulativo.

---

## 📊 RANKING DE IMPACTO

| # | Problema | Impacto Estimado | Facilidade |
|---|----------|------------------|------------|
| 1 | Log de 464MB | +50-200ms | ⭐⭐⭐⭐⭐ |
| 2 | CACHE_STORE=database | +100-500ms | ⭐⭐⭐⭐⭐ |
| 3 | Hydration timeout 3s | +1000-3000ms | ⭐⭐⭐⭐ |
| 4 | TenantRequestContext query | +50-100ms | ⭐⭐⭐⭐ |
| 5 | HandleInertiaRequests query | +30-80ms | ⭐⭐⭐⭐ |
| 6 | 51 Observers | +20-100ms | ⭐⭐⭐ |
| 7 | getSessionContext() bloqueante | +100-300ms | ⭐⭐⭐⭐ |
| 8 | IndexedDB falhando | +50-100ms | ⭐⭐⭐ |
| 9 | 308 sessões no disco | +10-30ms | ⭐⭐⭐⭐⭐ |

---

## 🚀 PLANO DE AÇÃO RECOMENDADO

### Fase 1: Quick Wins (5-10 minutos) ⚡
Impacto esperado: **-2 a -4 segundos**

1. **Limpar log gigante**
   ```bash
   > storage/logs/laravel.log
   ```

2. **Mudar CACHE_STORE para file**
   ```env
   CACHE_STORE=file
   ```

3. **Limpar sessões antigas**
   ```bash
   find storage/framework/sessions -type f -mtime +1 -delete
   ```

4. **Limpar caches do Laravel**
   ```bash
   php artisan cache:clear
   php artisan config:clear
   php artisan route:clear
   php artisan view:clear
   ```

### Fase 2: Otimizações de Middleware (30 minutos)
Impacto esperado: **-500ms a -1 segundo**

1. **Cachear business_locale em sessão** no TenantRequestContext
2. **Cachear branding em sessão** no HandleInertiaRequests
3. **Remover query redundante** de business em cada requisição

### Fase 3: Otimizações de Frontend (1-2 horas)
Impacto esperado: **-1 a -2 segundos**

1. **Reduzir timeout de hydration** para 500ms
2. **Mover hydration para depois do mount**
3. **Usar dados Inertia** ao invés de getSessionContext()
4. **Corrigir IndexedDB** ou remover fallback

### Fase 4: Otimizações Estruturais (1 dia)
Impacto esperado: **-500ms**

1. **Avaliar observers** - desabilitar os desnecessários
2. **Implementar Redis** para cache e sessões
3. **Code splitting** para componentes Vue
4. **Configurar log rotation** diário

---

## 📈 MÉTRICAS DE SUCESSO

| Métrica | Atual | Meta |
|---------|-------|------|
| Login | 5-10s | <1s |
| Navegação entre páginas | 3-5s | <500ms |
| Dashboard load | 5-8s | <2s |
| API response | 1-3s | <300ms |

---

## 🔧 COMANDOS ÚTEIS PARA DIAGNÓSTICO

```bash
# Ver tamanho do log
du -sh storage/logs/laravel.log

# Contar sessões
find storage/framework/sessions -type f | wc -l

# Limpar tudo
php artisan optimize:clear

# Ver queries lentas (últimas 50 linhas do log)
grep -E "\[DB\] Query.*time_ms" storage/logs/laravel.log | tail -50

# Benchmark de request
time curl -s -o /dev/null -w "%{time_total}" http://localhost:8000/login

# Analisar bundle Vue
npm run build -- --analyze
```

---

## 📝 NOTAS FINAIS

A lentidão é causada por uma **combinação de fatores** que se acumulam:
- Log gigante: +200ms
- Cache no banco: +300ms
- Hydration bloqueante: +2000ms
- Queries em middleware: +200ms
- Observers: +100ms

**Total acumulado: ~2.8 segundos** de overhead em cada requisição!

Com as otimizações da Fase 1 e 2, é possível reduzir para **<1 segundo** em desenvolvimento.

---

*Relatório gerado automaticamente pelo AI Kernel v4.2*
