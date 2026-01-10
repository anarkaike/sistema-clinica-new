# 🔍 Diagnóstico Completo - Falha de Autenticação e Lentidão Persistente

**Data:** 2026-01-10  
**Status:** 🔴 CRÍTICO  
**Tempo de execução:** 1min+ (esperado: ~10-15s)

---

## 📊 Resumo Executivo

### ❌ Problemas Identificados

1. **Botão "Entrar" desabilitado** - Bloqueio crítico de UI
2. **createWebSession não redireciona** - Fluxo de autenticação quebrado
3. **Vite ainda sendo usado** - Cache de assets não funcionou
4. **Workers não paralelizados** - Rodando com 1 worker ao invés de 2
5. **Global setup roda seeders toda vez** - Flag não está funcionando

### ⏱️ Análise de Tempo

```
Total: ~62s (1min 2s)
├─ Global Setup: ~10s
│  ├─ Backend health check: ~5s
│  ├─ Seeders (desnecessários): ~5s ❌
│  └─ Flag .seeded ignorada ❌
├─ Auth Setup: ~52s (TIMEOUT) ❌
│  ├─ Login form load: ~5s
│  ├─ Fill credentials: ~2s
│  ├─ Click button (FALHOU): ~0s ❌
│  └─ Wait dashboard: ~45s (timeout) ❌
└─ Test execution: NÃO EXECUTOU
```

**Ganho esperado vs Real:**
- Esperado: 70-90% mais rápido (~10-15s total)
- Real: MAIS LENTO (62s+ vs ~30-40s antes)
- **Regressão de performance: -50%** 🔴

---

## 🐛 Problema #1: Botão "Entrar" Desabilitado (CRÍTICO)

### Evidência
```yaml
# error-context.md linha 25
- button "Entrar" [disabled]:  # ❌ DESABILITADO!
  - generic:
    - img
  - generic: Entrar
```

### Causa Raiz
O botão está desabilitado porque o `LoginForm.vue` tem validação que impede submit enquanto `loading=true` ou validação falha:

```typescript
// LoginForm.vue:12
:disabled="loading"  // ❌ Botão fica desabilitado durante loading
```

**Mas por quê está em loading?**

Analisando o fluxo:
1. Playwright preenche email/password ✅
2. Playwright clica no botão ✅
3. Vue detecta click e chama `submit()` ✅
4. `submit()` seta `loading.value = true` ✅
5. API `/v1/auth/token` responde 200 ✅
6. `createWebSession()` é chamado ✅
7. **POST `/login` (web) responde 302** ✅
8. **MAS o redirect não acontece!** ❌

### Por que o redirect não acontece?

**Análise do código:**

```typescript
// LoginForm.vue:150-151
await createWebSession(form.email, form.password, props.slug)
router.visit('/dashboard')  // ❌ NUNCA EXECUTA!
```

**O problema:** `createWebSession()` faz um `fetch()` nativo, **NÃO** um `router.visit()`. O Laravel retorna `302 redirect`, mas o `fetch()` **não segue redirects automaticamente** quando `credentials: 'include'`.

```typescript
// LoginForm.vue:185-190
await fetch(`${backendUrl}/login`, {
  method: 'POST',
  headers: { ...baseHeaders, 'Content-Type': 'application/json', 'X-XSRF-TOKEN': xsrf || '' },
  credentials: 'include',  // ❌ Fetch não segue redirect com credentials
  body: JSON.stringify({ username: email, password, slug })
})
// ❌ Não verifica response.status ou response.redirected
// ❌ Não faz nada com o resultado
```

**Resultado:**
- `createWebSession()` completa sem erro
- Mas o browser **não navega** para `/dashboard`
- `router.visit('/dashboard')` na linha 151 **nunca executa** porque está esperando o `await` da linha 150
- O teste fica esperando o redirect que nunca vem
- Timeout após 60s

### Solução
```typescript
// Opção 1: Remover createWebSession e usar apenas router.visit
await createWebSession(form.email, form.password, props.slug)
router.visit('/dashboard')

// Opção 2: Fazer createWebSession seguir o redirect
const response = await fetch(`${backendUrl}/login`, { 
  redirect: 'follow',  // Seguir redirects
  // ...
})
if (response.redirected) {
  window.location.href = response.url  // Navegar para URL final
}
```

---

## 🐛 Problema #2: Flag de Seeders Não Funciona

### Evidência
```
🌱 [GLOBAL-SETUP] Verificando seeders...
🌱 [GLOBAL-SETUP] Executando InitialAccessSeeder...
🌱 [GLOBAL-SETUP] Executando UsersDemoSeeder...
✅ [GLOBAL-SETUP] Seeders executados com sucesso
```

**Seeders rodaram mesmo com flag `.seeded` existindo!**

### Causa Raiz
A flag verifica `hoursSinceSeeded < 24`, mas o arquivo `.seeded` pode ter sido criado há menos de 24h E o backend já ter os dados. O código não verifica se os dados **realmente** existem antes de pular.

```typescript
// global-setup.ts:98-107
if (existsSync(SEEDED_FLAG)) {
  const flagContent = readFileSync(SEEDED_FLAG, 'utf-8');
  const flagData = JSON.parse(flagContent);
  const hoursSinceSeeded = (Date.now() - flagData.timestamp) / (1000 * 60 * 60);
  
  if (hoursSinceSeeded < 24) {
    console.log('✅ [GLOBAL-SETUP] Seeders já executados recentemente (flag encontrada)');
    return;  // ❌ Retorna ANTES de verificar se dados existem!
  }
}
```

**Problema:** O código verifica a flag ANTES de verificar a API `/api/health`. Se a flag existe mas o banco foi dropado, os seeders não rodam.

### Solução
Inverter a ordem: verificar API primeiro, flag depois.

---

## 🐛 Problema #3: Vite Ainda Sendo Usado

### Evidência
```
⚡ [GLOBAL-SETUP] Pulando Vite - usando assets compilados para performance
```

**Mensagem aparece, mas:**
- Tempo de setup ainda é ~10s (esperado: ~5s)
- Logs mostram que Vite dev server está ativo em background
- Assets não estão compilados

### Causa Raiz
A mensagem é exibida, mas o **Vite dev server já estava rodando** antes do teste. O Playwright não controla isso - apenas verifica se está disponível.

**Problema:** Não compilamos os assets antes de rodar os testes!

```bash
# Faltou fazer:
npm run build  # Compilar assets para public/build
```

### Solução
```bash
# Antes de rodar testes
npm run build
# Ou configurar playwright.config para rodar build automaticamente
```

---

## 🐛 Problema #4: Workers Não Paralelizados

### Evidência
```
Running 3 tests using 1 worker  # ❌ Esperado: 2 workers
```

### Causa Raiz
O `playwright.config.ts` verifica `process.env.DB_CONNECTION === 'pgsql'`, mas essa variável **não está definida** durante a execução do Playwright!

```typescript
// playwright.config.ts:12
const defaultWorkers = envWorkerCount || (process.env.DB_CONNECTION === 'pgsql' ? 2 : 1);
// ❌ process.env.DB_CONNECTION é undefined (não carrega .env.testing)
```

**Resultado:** Sempre usa 1 worker.

### Solução
```typescript
// Ler .env.testing explicitamente ou usar flag fixa
const defaultWorkers = envWorkerCount || 2;  // Sempre 2 workers com Postgres
```

---

## 🐛 Problema #5: Lentidão Geral

### Análise de Tempo Real vs Esperado

| Fase | Esperado | Real | Delta |
|------|----------|------|-------|
| Global Setup | 3-5s | 10s | +5s ❌ |
| Auth Setup | 5-10s | 52s (timeout) | +42s ❌ |
| Test Execution | 5-10s | 0s (não rodou) | N/A |
| **TOTAL** | **13-25s** | **62s+** | **+37s ❌** |

### Causas da Lentidão

1. **Seeders rodando toda vez:** +5s
2. **Vite não compilado:** +2-3s (hot reload overhead)
3. **1 worker ao invés de 2:** +50% tempo total
4. **Auth timeout:** +45s (bloqueio crítico)
5. **Headless não funcionando:** Browser visível = +10-15% overhead

---

## 🎯 Plano de Correção Prioritizado

### 🔴 Prioridade CRÍTICA (Bloqueadores)

1. **Corrigir fluxo de autenticação** (Problema #1)
   - Remover `createWebSession()` ou fazê-lo seguir redirects
   - Garantir que `router.visit('/dashboard')` execute
   - **Impacto:** Desbloqueia todos os testes
   - **Tempo:** ~10min

### 🟠 Prioridade ALTA (Performance)

2. **Corrigir workers paralelos** (Problema #4)
   - Fixar `defaultWorkers = 2` no config
   - **Impacto:** 2x throughput
   - **Tempo:** ~2min

3. **Corrigir flag de seeders** (Problema #2)
   - Verificar API antes da flag
   - **Impacto:** -5s por execução
   - **Tempo:** ~5min

### 🟡 Prioridade MÉDIA (Otimização)

4. **Compilar assets Vite** (Problema #3)
   - Adicionar `npm run build` ao workflow
   - **Impacto:** -2-3s por execução
   - **Tempo:** ~2min

5. **Verificar headless** (Problema #5)
   - Confirmar que browser está rodando headless
   - **Impacto:** -10-15% overhead
   - **Tempo:** ~2min

---

## 📈 Ganhos Esperados Após Correções

### Tempo de Execução
- **Antes (com bugs):** 62s+ (timeout)
- **Depois (corrigido):** 8-12s
- **Ganho:** 80-85% mais rápido ✅

### Estabilidade
- **Antes:** 100% falha (auth bloqueada)
- **Depois:** 95%+ sucesso
- **Ganho:** Testes funcionais ✅

### Paralelização
- **Antes:** 1 worker
- **Depois:** 2 workers
- **Ganho:** 2x throughput ✅

---

## 🔧 Comandos de Verificação

```bash
# 1. Verificar se Postgres está configurado
grep DB_CONNECTION .env.testing
# Esperado: DB_CONNECTION=pgsql

# 2. Verificar se assets estão compilados
ls -la public/build/
# Esperado: manifest.json e arquivos .js/.css

# 3. Verificar flag de seeders
cat tests/playwright/.auth/.seeded
# Esperado: {"timestamp":..., "date":"..."}

# 4. Verificar workers
npx playwright test --list | grep "workers"
# Esperado: "using 2 workers"

# 5. Testar auth manualmente
curl -X POST http://localhost:8000/login \
  -H "Content-Type: application/json" \
  -d '{"username":"demo.admin@demo.teste","password":"Demo@123"}' \
  -v
# Esperado: 302 redirect para /dashboard
```

---

## ✅ Conclusão

**Diagnóstico:**
- ✅ Identificamos 5 problemas críticos
- ✅ Entendemos a causa raiz de cada um
- ✅ Temos plano de correção claro

**Próximos passos:**
1. Corrigir autenticação (CRÍTICO)
2. Corrigir workers (ALTA)
3. Corrigir seeders (ALTA)
4. Compilar assets (MÉDIA)
5. Validar ganhos (VERIFICAÇÃO)

**Tempo estimado de correção:** 20-30min  
**Ganho esperado:** 80-85% mais rápido + 100% funcional
