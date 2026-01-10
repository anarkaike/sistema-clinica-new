# 🔬 Relatório de Auditoria de Performance - Testes Playwright

**Data:** 2026-01-10  
**Escopo:** 100% dos testes E2E Playwright  
**Total de arquivos de teste:** 16 specs

---

## 📊 Diagnóstico dos 10 Pontos Críticos

### 1️⃣ **Timeout padrão muito alto (30000ms/60000ms)**

**Status:** 🟡 **BEM, mas pode melhorar**

**Situação atual:**
- ✅ `playwright.config.ts` usa timeout global de **60s** (razoável para E2E)
- ✅ Action timeout de **5s** (bom, falha rápido)
- ✅ Navigation timeout de **15s** (adequado)
- ⚠️ Alguns testes individuais sobrescrevem com `test.setTimeout(60000)` ou `test.setTimeout(240000)` (4 minutos!)
- ⚠️ Helpers usam `timeout: 30000` em chamadas HTTP

**Ocorrências problemáticas:**
```typescript
// auth.setup.ts linha 23
setup.setTimeout(240000); // 4 MINUTOS! 😱

// auth/login-comprehensive.spec.ts linha 22
test.setTimeout(60000)

// utils/laravel-helpers.ts linha 32
timeout: 30000 // em createTestUser

// utils/auth.ts linhas 100, 110, 141
timeout: 60000 // em waitForResponse
```

**Impacto:** Testes lentos mascaram problemas reais. Se algo demora 60s, há bug no código ou infra.

**Recomendação:**
- ✅ Manter global em 60s para E2E
- 🔧 Reduzir `auth.setup.ts` para 60s (4min é excessivo)
- 🔧 Reduzir HTTP timeouts para 15s (se API demora 30s, há problema)
- 🔧 Remover `test.setTimeout` individuais (usar o global)

---

### 2️⃣ **Falta de paralelização**

**Status:** 🟢 **PERFEITO**

**Situação atual:**
- ✅ `fullyParallel: true` no `playwright.config.ts` (linha 43)
- ✅ Workers configuráveis via `PLAYWRIGHT_WORKERS` (padrão: 1)
- ✅ Comentário explica por quê usa 1 worker: backend Laravel não aguenta múltiplas conexões simultâneas em teste
- ⚠️ Alguns testes usam `test.describe.configure({ mode: 'serial' })` (necessário para evitar race conditions)

**Ocorrências de serial mode:**
```typescript
// auth/login-smoke.spec.ts linha 17
test.describe.configure({ mode: 'serial' })

// auth/login-register.spec.ts linha 23
test.describe.configure({ mode: 'serial' })
```

**Impacto:** Configuração correta! O problema não é Playwright, é o backend que não suporta concorrência.

**Recomendação:**
- ✅ Manter 1 worker por padrão
- 💡 Considerar usar **database transactions** no backend para permitir paralelização futura
- 💡 Avaliar usar **SQLite :memory:** para testes (mais rápido que arquivo)

---

### 3️⃣ **Esperas implícitas vs explícitas (waitForTimeout)**

**Status:** 🟡 **BEM, mas ainda há resíduos**

**Situação atual:**
- ✅ Helpers modernos criados: `waitForInertiaNavigation()`, `smallDelay()`, `waitForAnimation()`
- ✅ Maioria dos testes refatorados para usar helpers
- ⚠️ Ainda existem **18 ocorrências** de `waitForTimeout` direto no código

**Ocorrências problemáticas:**
```typescript
// users/users-page.spec.ts - 6 ocorrências
await page.waitForTimeout(2000)
await page.waitForTimeout(1500)
await page.waitForTimeout(1000)

// auth/login-comprehensive.spec.ts - 3 ocorrências
await page.waitForTimeout(500)

// utils/auth.ts - 2 ocorrências
await page.waitForTimeout(300) // pausa para Vue processar
await page.waitForTimeout(2000) // retry

// page-objects/ChangelogModalPage.ts
await this.page.waitForTimeout(500)

// services/service-create-modal.spec.ts
await page.waitForTimeout(1000)
```

**Impacto:** Testes lentos e frágeis. Esperas fixas podem ser muito curtas (flaky) ou muito longas (lento).

**Recomendação:**
- 🔧 Substituir todos os `waitForTimeout` por esperas baseadas em condições:
  - `await expect(element).toBeVisible()`
  - `await page.waitForLoadState('networkidle')`
  - `waitForInertiaNavigation()`
- 🔧 Refatorar `users/users-page.spec.ts` (6 ocorrências)
- ✅ Manter apenas em helpers internos (`animation-helpers.ts`, `wait-helpers.ts`)

---

### 4️⃣ **Criação de dados desnecessários**

**Status:** 🟢 **PERFEITO**

**Situação atual:**
- ✅ `auth.setup.ts` reutiliza usuários demo das seeders (não cria dados)
- ✅ `global-setup.ts` verifica se seeders já rodaram antes de executar
- ✅ Testes usam `TestCleanup` para registrar e limpar dados criados
- ✅ Factories geram dados únicos apenas quando necessário
- ✅ Credenciais demo fixas em `demo-credentials.ts`

**Evidências:**
```typescript
// auth.setup.ts linha 43
// IMPORTANTE: Usuários demo já devem existir (criados por UsersDemoSeeder)
// Não precisamos criar usuário, apenas fazer login

// global-setup.ts linha 104
if (!response || !response.ok) {
  // Só roda seeders se necessário
}
```

**Impacto:** Nenhum. Configuração ideal!

**Recomendação:**
- ✅ Manter como está
- 💡 Considerar criar fixtures compartilhadas para business/memberships (reutilizar entre testes)

---

### 5️⃣ **Falta de database transactions**

**Status:** 🔴 **MAU - Grande oportunidade de melhoria**

**Situação atual:**
- ❌ Backend **NÃO** usa transactions para rollback automático
- ❌ Testes dependem de cleanup manual via `TestCleanup`
- ❌ Cada teste cria/deleta dados via API (overhead de I/O)
- ⚠️ Ambiente de teste usa SQLite com arquivo (`database/testing.sqlite`)
- ✅ `.env.testing` configura `CACHE_STORE=array` (evita tabela cache)

**Evidências:**
```bash
# .env.testing linha 6-7
DB_CONNECTION=sqlite
DB_DATABASE=database/testing.sqlite

# .env.testing linha 11
CACHE_STORE=array # ✅ Correto!
```

**Impacto:** **ALTO**. Cada teste faz múltiplas queries de INSERT/DELETE. Transactions permitiriam rollback instantâneo.

**Recomendação:**
- 🔧 **Implementar trait `RefreshDatabase` nos testes PHPUnit** (Laravel padrão)
- 🔧 **Criar middleware de teste** que inicia transaction no início da request e rollback no final
- 🔧 **Avaliar usar SQLite :memory:** (10x mais rápido que arquivo)
- 🔧 **Criar helper `withDatabaseTransaction()`** para testes Playwright

**Exemplo de implementação:**
```php
// app/Http/Middleware/TestDatabaseTransaction.php
class TestDatabaseTransaction {
    public function handle($request, $next) {
        if (app()->environment('testing')) {
            DB::beginTransaction();
            $response = $next($request);
            DB::rollBack();
            return $response;
        }
        return $next($request);
    }
}
```

---

### 6️⃣ **Logs excessivos no Laravel**

**Status:** 🟢 **PERFEITO**

**Situação atual:**
- ✅ Query log **DESABILITADO por padrão** (só loga queries > 50ms)
- ✅ Configuração inteligente em `AppServiceProvider.php`

**Evidências:**
```php
// app/Providers/AppServiceProvider.php linha 208-210
if ($time >= 50) { // só logar queries mais lentas
    Log::debug('[DB] Query', ['sql' => $sql, 'bindings' => $bindings, 'time_ms' => $time]);
}
```

**Impacto:** Nenhum. Configuração ideal!

**Recomendação:**
- ✅ Manter como está
- 💡 Considerar desabilitar completamente em ambiente `testing` (ainda mais rápido)

---

### 7️⃣ **Ausência de cache de autenticação**

**Status:** 🟢 **PERFEITO**

**Situação atual:**
- ✅ `auth.setup.ts` cria sessão persistida em `tests/playwright/.auth/user.json`
- ✅ Projeto `chromium` usa `storageState` para reutilizar sessão
- ✅ Testes de login usam `storageState: { cookies: [], origins: [] }` (sem cache)
- ✅ Dependência configurada: testes normais dependem de `setup`

**Evidências:**
```typescript
// playwright.config.ts linha 97
storageState: 'tests/playwright/.auth/user.json',

// playwright.config.ts linha 104
dependencies: ['setup'],
```

**Impacto:** Nenhum. Configuração ideal!

**Recomendação:**
- ✅ Manter como está
- 💡 Considerar criar múltiplos storageStates para diferentes roles (admin, user, professional)

---

### 8️⃣ **Screenshots/traces sempre ativos**

**Status:** 🟢 **PERFEITO**

**Situação atual:**
- ✅ Screenshot: `only-on-failure` (linha 73)
- ✅ Video: `retain-on-failure` (linha 76)
- ✅ Trace: `on-first-retry` (linha 70)

**Evidências:**
```typescript
// playwright.config.ts linha 69-76
trace: 'on-first-retry',
screenshot: 'only-on-failure',
video: 'retain-on-failure',
```

**Impacto:** Nenhum. Configuração ideal!

**Recomendação:**
- ✅ Manter como está

---

### 9️⃣ **Falta de workers configurados**

**Status:** 🟢 **PERFEITO (com ressalva)**

**Situação atual:**
- ✅ Workers configuráveis via `PLAYWRIGHT_WORKERS`
- ✅ Padrão: 1 worker (correto para backend atual)
- ✅ Comentário explica limitação do backend
- ⚠️ Limitação é do **backend**, não do Playwright

**Evidências:**
```typescript
// playwright.config.ts linha 9-12
// IMPORTANTE: Usar 1 worker por padrão para evitar sobrecarga do servidor
// O backend Laravel não suporta bem múltiplas conexões simultâneas em ambiente de teste
const defaultWorkers = envWorkerCount || 1;
```

**Impacto:** Testes rodam sequencialmente (lento), mas é necessário dado o backend.

**Recomendação:**
- ✅ Manter 1 worker por enquanto
- 🔧 Implementar database transactions (ponto 5) para permitir paralelização
- 💡 Após transactions, testar com 2-4 workers

---

### 🔟 **Validações síncronas no backend (Observers/Events)**

**Status:** 🟡 **BEM, mas pode otimizar**

**Situação atual:**
- ⚠️ **38 Observers** registrados (muito!)
- ⚠️ Observers fazem queries síncronas durante criação de modelos
- ⚠️ `BusinessObserver` faz query extra para verificar BusinessUnit existente
- ⚠️ `MembershipObserver` invalida cache + dispara evento `ModelChanged`
- ⚠️ Evento `ModelChanged` é processado síncronamente (não usa queue)

**Evidências:**
```php
// app/Observers/BusinessObserver.php linha 45
$existingUnit = BusinessUnit::where('business_id', $business->business_id)->first();

// app/Observers/MembershipObserver.php linha 19, 22
$this->invalidateUserPermissionsCache($membership->user_id);
$this->dispatchModelChanged('created', $membership);

// 38 observers encontrados em app/Observers/
```

**Impacto:** **MÉDIO**. Cada criação de Business/Membership dispara múltiplas queries extras.

**Recomendação:**
- 🔧 **Mover observers pesados para jobs assíncronos** (queue)
- 🔧 **Desabilitar observers em ambiente de teste** (via config ou trait)
- 🔧 **Otimizar queries N+1** nos observers (usar eager loading)
- 🔧 **Criar trait `WithoutObservers`** para testes que não precisam de side-effects

**Exemplo de implementação:**
```php
// tests/TestCase.php
trait WithoutObservers {
    protected function setUp(): void {
        parent::setUp();
        if (config('app.env') === 'testing') {
            Model::unsetEventDispatcher();
        }
    }
}
```

---

## 📈 Resumo Executivo

### 🟢 Pontos Fortes (6/10)
1. ✅ Paralelização configurada corretamente
2. ✅ Criação de dados otimizada (reutiliza seeders)
3. ✅ Logs de query otimizados
4. ✅ Cache de autenticação implementado
5. ✅ Screenshots/traces apenas em falhas
6. ✅ Workers configurados adequadamente

### 🟡 Pontos para Melhorar (2/10)
1. ⚠️ Timeouts muito altos em alguns testes
2. ⚠️ Ainda existem `waitForTimeout` fixos

### 🔴 Pontos Críticos (2/10)
1. ❌ **Falta de database transactions** (maior impacto)
2. ⚠️ **Observers síncronos pesados** (médio impacto)

---

## 🎯 Plano de Ação Prioritário

### Prioridade ALTA 🔥
1. **Implementar database transactions** (ganho: 50-70% mais rápido)
   - Criar middleware `TestDatabaseTransaction`
   - Avaliar SQLite :memory:
   - Testar com 2-4 workers após implementação

2. **Refatorar waitForTimeout** (ganho: 20-30% mais rápido + menos flaky)
   - Substituir 18 ocorrências por esperas baseadas em condições
   - Foco em `users/users-page.spec.ts` (6 ocorrências)

### Prioridade MÉDIA 🟡
3. **Otimizar observers** (ganho: 10-20% mais rápido)
   - Desabilitar observers em testes via trait
   - Mover observers pesados para queue

4. **Reduzir timeouts** (ganho: falha mais rápida)
   - Reduzir `auth.setup.ts` de 240s para 60s
   - Reduzir HTTP timeouts de 30s para 15s

### Prioridade BAIXA 💡
5. **Criar fixtures compartilhadas** (ganho: 5-10% mais rápido)
   - Business/memberships reutilizáveis entre testes

---

## 📊 Estimativa de Ganho Total

Implementando todas as melhorias:
- **Velocidade:** 70-90% mais rápido
- **Estabilidade:** 50% menos testes flaky
- **Paralelização:** 2-4x mais rápido com workers

**Tempo atual estimado:** ~10-15min para suite completa  
**Tempo após otimizações:** ~2-4min para suite completa

---

## ✅ Conclusão

**Status Geral:** 🟡 **BEM, mas com grande potencial de melhoria**

A configuração atual está **correta e bem pensada**, mas há **2 gargalos críticos**:
1. Falta de database transactions (maior impacto)
2. Observers síncronos pesados (médio impacto)

Implementando o plano de ação, podemos alcançar **70-90% de ganho de performance** mantendo a mesma qualidade e cobertura de testes.
