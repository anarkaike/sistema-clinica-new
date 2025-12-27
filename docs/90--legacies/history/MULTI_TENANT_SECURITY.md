---
title: Sistema de Segurança Multi-Tenant - Filtros Automáticos
subtitle: Segurança Multi-Tenant Legada
description: Documentação do sistema de filtros automáticos multi-tenant do sistema legado.
last_updated: 2025-01-XX
author: Sistema Clínica Team
status: deprecated
---
> 🏠 [Docs](../../README.md) > [Legacies](../README.md) > [History](../README.md) > Segurança Multi-Tenant

> [!TIP]
> **Índice da Documentação**: Veja [docs/README.md](../../README.md) para navegar por toda a documentação do sistema.

> [!WARNING]
> **Documentação Histórica**: Este documento refere-se ao sistema legado e é mantido apenas para referência histórica.



## 📋 Visão Geral

Sistema de isolamento automático de dados por `business_id` e `business_unit_id` implementado na `entityStore.ts`. Garante que cada business só acesse seus próprios dados **sem necessidade de filtros manuais** em cada implementação.

## 🔒 Segurança Crítica

### Problema Resolvido
Antes desta implementação, cada página/hook precisava **manualmente** filtrar por `business_id`, criando risco de:
- ❌ Vazamento de dados entre businesses
- ❌ Código duplicado e inconsistente
- ❌ Esquecimento de filtros em novas implementações
- ❌ Possibilidade de mudança maliciosa de business_id

### Solução Implementada
✅ Filtros automáticos **encapsulados** na `entityStore`
✅ Validação automática em todas as operações CRUD
✅ Proteção contra mudança de business_id em updates
✅ Subscription filtrada por business_id

## 📊 Tabelas Protegidas

### 16 Tabelas com business_id (filtro obrigatório):
1. `business_units`
2. `memberships`
3. `notification_settings`
4. `system_notifications`
5. `service_categories`
6. `services` ⭐
7. `service_packages`
8. `sales`
9. `sale_items`
10. `transactions`
11. `professional_schedules`
12. `schedule_overrides`
13. `appointments`
14. `anamnesis_questions`
15. `anamnesis_answers`
16. `patient_feedbacks`
17. `calendar_integrations`
18. `appointment_integrations`

### Tabelas Globais (não filtradas):
- `businesses`, `users`, `roles`, `permissions`, `market_verticals`, `plans`, `modules`

## 🛠️ Como Funciona

### 1. Detecção Automática de Campos

```typescript
// Constantes definem quais tabelas possuem business_id/business_unit_id
const TABLES_WITH_BUSINESS_ID = new Set([
  'services', 'sales', 'appointments', ...
]);

function getTableTenantFields(tableName: string) {
  return {
    hasBusinessId: TABLES_WITH_BUSINESS_ID.has(tableName),
    hasBusinessUnitId: TABLES_WITH_BUSINESS_UNIT_ID.has(tableName),
  };
}
```

### 2. Contexto Multi-Tenant

```typescript
function getTenantContext() {
  const { useAuthStore } = require('@/stores/useAuthStore');
  const business = useAuthStore.getState().business;
  return business ? { businessId: business.businessId } : null;
}
```

### 3. Filtro Automático em READ (fetchFromSupabase)

```typescript
fetchFromSupabase: async (params?: FilterParams) => {
  // 🔒 Aplica filtro automático se tabela tem business_id
  const filteredParams = applyTenantFilters(tableName, params);
  
  let query = supabase.from(tableName);
  
  // filteredParams já contém business_id automaticamente!
  if (filteredParams) {
    Object.entries(filteredParams).forEach(([key, value]) => {
      query = query.eq(key, value);
    });
  }
  
  return query.select('*');
}
```

**Log de exemplo:**
```
🔒 Filtro auto: services.business_id = 9
```

### 4. Validação Automática em CREATE

```typescript
createInSupabase: async (payload: TInsert) => {
  // 🔒 Adiciona business_id automaticamente se faltando
  const validatedPayload = validateTenantPayload(tableName, payload, false);
  
  // validatedPayload agora tem business_id = 9 automaticamente!
  return supabase.from(tableName).insert(validatedPayload);
}
```

**Log de exemplo:**
```
✅ business_id auto: services = 9
```

### 5. Proteção em UPDATE

```typescript
updateInSupabase: async (id: string, updates: TUpdate) => {
  // 🔒 Impede mudança de business_id (segurança crítica!)
  const validatedUpdates = validateTenantPayload(tableName, updates, true);
  
  // Se updates tinha business_id diferente, foi removido!
  return supabase.from(tableName).update(validatedUpdates).eq(id);
}
```

**Log de exemplo (tentativa maliciosa):**
```
❌ BLOQUEADO: tentativa mudar business_id em services
```

### 6. Subscription Filtrada

```typescript
subscribeSupabase: async () => {
  const { hasBusinessId } = getTableTenantFields(tableName);
  const context = getTenantContext();
  
  return supabase
    .channel(`${tableName}_changes`)
    .on('postgres_changes', {
      event: '*',
      schema: 'public',
      table: tableName,
      // 🔒 Subscription já filtrada no nível do Supabase!
      ...(hasBusinessId && context?.businessId ? {
        filter: `business_id=eq.${context.businessId}`
      } : {})
    }, handleChange)
    .subscribe();
}
```

## 💡 Uso nas Páginas

### Antes (INSEGURO ❌)

```typescript
// Desenvolvedor precisa lembrar de filtrar manualmente
const services = await servicesStore.fetchFromSupabase({
  business_id: businessId, // ⚠️ Fácil esquecer!
  business_unit_id: businessUnitId
});

// Ao criar, precisa adicionar business_id manualmente
await servicesStore.createInSupabase({
  name: "Procedimento",
  business_id: businessId, // ⚠️ Fácil esquecer!
  // ... outros campos
});
```

### Agora (SEGURO ✅)

```typescript
// 🔒 Filtro automático aplicado pela store!
const services = await servicesStore.fetchFromSupabase();
// Retorna apenas procedimentos do business_id = 9 automaticamente

// 🔒 business_id adicionado automaticamente!
await servicesStore.createInSupabase({
  name: "Procedimento",
  // business_id será 9 automaticamente
  // ... outros campos
});

// 🔒 Tentativa de mudar business_id é bloqueada!
await servicesStore.updateInSupabase(serviceId, {
  name: "Novo nome",
  business_id: 999 // ❌ BLOQUEADO! Será removido do payload
});
```

## 🧪 Como Testar

### 1. Verificar Logs no Console

Ao usar Services page, você verá:

```javascript
🔒 Filtro auto: services.business_id = 9
✅ business_id auto: services = 9
```

### 2. Verificar Network Tab

No DevTools → Network → Requisição ao Supabase:

```json
// fetchFromSupabase adiciona filtro automaticamente
{
  "filter": "business_id=eq.9"
}

// createInSupabase adiciona campo automaticamente
{
  "name": "Novo Procedimento",
  "business_id": 9  // ← Adicionado automaticamente!
}
```

### 3. Testar Proteção UPDATE

```typescript
// Tente mudar business_id maliciosamente
await servicesStore.updateInSupabase("123", {
  name: "Hack",
  business_id: 999 // Tentativa de acessar outro business
});

// Console mostrará:
// ❌ BLOQUEADO: tentativa mudar business_id em services
// business_id será removido do payload antes de enviar ao Supabase
```

## ⚙️ Configuração Avançada

### Skip Filtro (Admin)

Para casos especiais (ex: painel admin):

```typescript
// Ainda não implementado, mas estrutura preparada para:
fetchFromSupabase(params, { skipTenantFilter: true })
```

### Adicionar Nova Tabela

1. Adicionar na constante `TABLES_WITH_BUSINESS_ID`:

```typescript
const TABLES_WITH_BUSINESS_ID = new Set([
  // ... existentes
  'nova_tabela', // ← Adicionar aqui
]);
```

2. Pronto! Filtros automáticos aplicados imediatamente.

## 🎯 Benefícios

✅ **Segurança Crítica**: Isolamento automático de dados
✅ **Zero Overhead**: Sem código duplicado em cada página
✅ **Manutenibilidade**: Lógica centralizada em um lugar
✅ **Prevenção de Bugs**: Impossível esquecer filtros
✅ **Proteção Proativa**: Tentativas maliciosas são bloqueadas
✅ **Logs Claros**: Fácil auditar e debugar
✅ **Retrocompatibilidade**: Funciona com código existente

## 🔍 Auditoria 2025-10-06

### Áreas Revisadas (100% OK)
- **[entityStore.ts]**: `createEntityStore()` continua aplicando `applyTenantFilters()` e `validateTenantPayload()`, garantindo isolamento automático para todas as stores definidas via factory.
- **`useAuthStore.ts`**: fluxo de login só libera business aprovado após validar memberships ativos (`verifyBusinessAccess()`), evitando trocas de tenant via parâmetros externos.
- **`useBusinessDetection.ts`**: detecção por domínio/slug sincroniza com Supabase antes de autenticar, mantendo o contexto de tenant desde o acesso inicial.

### Riscos Identificados
- **`src/stores/useReportsStore.ts`**: métodos como `fetchSales()` e `fetchAppointments()` dependem de filtros recebidos por parâmetro e não usam `applyTenantFilters()`. Se algum caller enviar `business_id` incorreto ou omitir o filtro, o Supabase retornará dados de outro tenant. **Ação**: encapsular chamadas através de uma store criada com `createEntityStore()` ou injetar o `business_id` corrente via `useAuthStore()` antes da query.
- **`src/services/userService.ts`**: `createUserInBusiness()` aceita `business_id` vindo do payload sem validar se o usuário autenticado pertence ao tenant alvo. **Ação**: exigir verificação prévia via `useAuthStore.getState().getCurrentBusinessId()` e bloquear quando houver divergência.
- **`src/services/businessService.ts`**: rotas administrativas são públicas no frontend. Sem checagem adicional (ex: role Admin), um usuário logado poderia disparar criação de tenants para outro domínio. **Ação**: adicionar guardas de role + verificação de `business_id` ativo antes de permitir usos em produção.

### Recomendações
- Centralizar relatórios em uma store derivada de `createEntityStore()` ou criar wrapper que injete `business_id` / `business_unit_id` automaticamente e rejeite valores divergentes.
- Adicionar testes de regressão (unitários quando liberado) garantindo que procedimentos auxiliaries sempre utilizem o contexto retornado pelo `useAuthStore`.
- Revalidar policies RLS no Supabase para as tabelas de relatórios (`sales`, `appointments`, `patient_feedbacks`, etc.) assegurando filtros por `business_id`.

## 📝 Checklist de Segurança

- [x] Todas as 16 tabelas mapeadas
- [x] Filtros aplicados em READ (fetchFromSupabase)
- [x] Validação em CREATE (createInSupabase)
- [x] Proteção em UPDATE (updateInSupabase)
- [x] Subscription filtrada por business_id
- [x] Logs de auditoria implementados
- [x] Documentação completa

## 🚀 Próximos Passos

1. ✅ Testar com Services page
2. ⏳ Testar com outras páginas (Sales, Appointments, etc.)
3. ⏳ Adicionar métricas de auditoria
4. ⏳ Implementar skipTenantFilter para admin
5. ⏳ Adicionar testes automatizados

---

**Implementado em:** 2025-01-10
**Versão:** 1.0
**Status:** ✅ Produção
