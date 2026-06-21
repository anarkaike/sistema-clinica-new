---
title: Débito · Migração de Type Safety (TypeScript `any`)
subtitle: 01--type-safety-migration
description: Eliminação de 657 ocorrências de `any` implícito/explícito e padronização de type hints em componentes Vue e funções TypeScript.
author: Architecture Chapter
status: open
severity: HIGH
effort: 40 hours (2-3 semanas)
last_updated: 2026-06-17
---

> 🏠 [Docs](../../../README.md) > [Tech Manual](../../README.md) > [Backlog](README.md) > Type Safety Migration

# 💾 Débito: Migração de Type Safety

> ![Status](https://img.shields.io/badge/Status-Aberto-orange?style=flat-square) · ![Severidade](https://img.shields.io/badge/Severidade-ALTA-red?style=flat-square) · ![Esforço](https://img.shields.io/badge/Esforço-40h-yellow?style=flat-square)

## 🧭 Descoberta de execução (2026-06-18)

Investigação no ambiente refinou o diagnóstico e o caminho:

- **Baseline real**: `npm run type-check` (`vue-tsc --noEmit`) tinha **7 erros pré-existentes** — todos corrigidos (User sem campo legado `role`; `listUsersNoCache` retornando chave `items` enquanto o caller esperava `users`). O type-check agora passa com **0 erros** e serve de **gate de regressão** para esta migração.
- **Contagem atual**: ~**543** ocorrências de `any` nos módulos (`resources/js/modules/`).
- **🚧 Bloqueador-raiz dos `any` na camada `data/`**: o tipo de domínio escrito à mão (ex: `Sale` em `domain/model.ts`) **diverge** do tipo inferido pelo schema Zod (ex: `SaleSchema` em `domain/validation.ts`). As funções de API retornam o tipo inferido do Zod, então tipar `createEntityQueries<Sale>` ou estreitar `payload: any` quebra o type-check. O `any` está **encobrindo essa divergência**.
- **➡️ Passo fundacional recomendado (faça ANTES de remover `any` em massa)**: reconciliar modelo e schema **derivando o tipo do schema** — `export type Sale = z.infer<typeof SaleSchema>` — e remover o `model.ts` duplicado, OU alinhar os dois campo a campo. Só depois disso a remoção de `any` na camada `data/` flui sem regressão.
- **Sem validação de runtime no ambiente**: o frontend usa Vitest/Cypress (pesados/instáveis aqui). O **único gate confiável** é o `type-check`. Toda remoção de `any` deve manter o type-check em 0 erros.

## 📦 Progresso por módulo (reconciliação `createEntityQueries<any>` → `<Entity>`)

### ✅ Reconciliados (type-check em 0)

| Módulo | Abordagem |
| :--- | :--- |
| `sales` | `Sale` derivado de `z.infer<typeof SaleSchema>` (model duplicado removido) + `<Sale>` |
| `services` | `<Service>` (modelo rico em relations preservado; schema-inferido é atribuível) |
| `service_package_items` | `<ServicePackageItem>` |
| `market_verticals` | `<MarketVertical>` |
| `roles` | `<Role>` |
| `users` / `user_professionals` | corrigidos os 7 erros de baseline (campo legado `role`, chave `users`/`items`) |

### 🔜 Follow-ups por módulo (bloqueados — exigem decisão de schema)

| Módulo | Bloqueador | Correção sugerida |
| :--- | :--- | :--- |
| `appointments` | Schema marca `id`/campos obrigatórios como **opcionais** → retorno de `create/update` não é atribuível ao model | Tornar `id` obrigatório no `AppointmentSchema` (validar parse de listas) |
| `business_units` | idem (id opcional no schema) | `id` obrigatório no `BusinessUnitSchema` |
| `sale_items` | idem | `id` obrigatório no `SaleItemSchema` |
| `transactions` | idem | `id` obrigatório no `TransactionSchema` |
| `service_packages` | Bug latente de consumidor: `ServicePackageForm.vue:158` lê `service_package_id`, ausente no model `ServicePackage` | Decidir: adicionar `service_package_id` ao model **ou** corrigir o form |
| `businesses` | **Sem schema Zod** em `validation.ts` | Criar `BusinessSchema` e então reconciliar |
| `api_keys` | **Sem schema Zod** em `validation.ts` | Criar `ApiKeySchema` e então reconciliar |

> ⚠️ As correções acima têm implicações de runtime (parsing de respostas) que **não podem ser validadas neste ambiente** (sem Vitest/Cypress confiáveis). Devem ser feitas com a suíte de frontend disponível.


## 🔎 Problema

O codebase contém **657 ocorrências de `any`** (implícito via `as any` ou sem type hint em functions), criando:

- **Perda de segurança de tipos**: IDE não avisa sobre propriedades inválidas
- **Maiores riscos de runtime**: bugs silenciosos em dados de API ou composables
- **Dificuldade de refatoração**: não é possível validar mudanças de signature com confiança
- **Documentação implícita**: novas features têm que adivinhar shapes esperados

### Exemplo Problemático

```typescript
// ❌ sales/data/api.ts
export const createSale = async (payload: any) => {
  const response = await api.post('/sales', payload)
  return response.data as any // duplo any
}

// ❌ patients/domain/model.ts
export const parsePatient = (data: any): any => {
  return {
    id: data.id,
    name: data.name_full, // não há type checking — 'name_full' pode estar errado
  }
}

// ❌ sales/ui/SaleForm.vue
<script setup lang="ts">
const form = ref<any>({})
const onSubmit = (values: any) => { // sem props typing
  // ...
}
</script>
```

## 📊 Dados do Débito

| Categoria | Contagem | Arquivos Afetados |
| :--- | :--- | :--- |
| API responses (`response.data as any`) | 180+ | `*/data/api.ts` (12 arquivos) |
| Function params (`(data: any)`) | 220+ | Composables, Services |
| Implicit any (props, state) | 150+ | Vue components (40+) |
| Casting (`as any`) | 107+ | Various operations |

### Top 3 Arquivos com Maior Concentração

1. **`resources/js/modules/sales/data/api.ts`** — 24 ocorrências
2. **`resources/js/modules/appointments/domain/composables.ts`** — 18 ocorrências
3. **`resources/js/modules/patients/ui/PatientForm.vue`** — 15 ocorrências

## ✅ Definição de Pronto (DoD)

### Phase 1: Fundação (API Contracts)
- [ ] Criar schemas Zod para **todas** as responses de API (sales, appointments, patients, finances, etc.)
- [ ] Exportar tipos derivados: `type SaleResponse = z.infer<typeof saleSchema>`
- [ ] Atualizar `*/data/api.ts` para retornar tipos derivados de Zod, não `any`
- [ ] Testes: confirmar que runtime validation funciona para 100% das responses

### Phase 2: Composables & Services
- [ ] Auditar e tipar signatures de composables (`usePatientForm`, `useSalesCart`, etc.)
- [ ] Converter `(data: any)` → `(data: TypedModel)` em todos os 20+ composables
- [ ] Converter return types: `() => any` → `() => TReturnType`
- [ ] Testes: rodar suite existente, sem regressions

### Phase 3: Vue Components
- [ ] Converter `<script setup lang="ts">` com `any` para typed props:
  ```typescript
  interface Props {
    patient: Patient
    onSave?: (patient: Patient) => void
  }
  defineProps<Props>()
  ```
- [ ] Tipar form states: `ref<any>({})` → `ref<FormState>({})`
- [ ] 40+ componentes afetados

### Phase 4: Type Consistency Across Frontend
- [ ] Validar que nenhum `.eslintrc.json` permite `any` implícito
- [ ] Adicionar rule: `@typescript-eslint/no-explicit-any: error` (com exceções documentadas)
- [ ] Run type checker: `vue-tsc --noEmit` sem erros

### Phase 5: Validation & Documentation
- [ ] Rodar testes E2E com novos types (regressões)
- [ ] Documentar padrão de type safety em [Backend Patterns](../20--project-architecture-patterns/backend-patterns/type-system.md)
- [ ] Criar guide: "Como adicionar um novo endpoint e seu tipo"

## 🎯 Resultado Esperado

```typescript
// ✅ Antes (this PR)
export const createSale = async (payload: CreateSaleRequest) => {
  const response = await api.post('/sales', payload)
  return saleResponseSchema.parse(response.data) // type-safe
}

// ✅ Componente
<script setup lang="ts">
interface Props {
  patient: PatientModel
}
const props = defineProps<Props>()

const form = ref<SaleFormState>({
  items: [],
  total: 0,
})
</script>
```

## 🔗 Recursos

- Zod Schema Guide: [Data Validation](../20--project-architecture-patterns/backend-patterns/data-validation.md)
- Vue 3 + TypeScript: [Component Type Safety](../20--project-architecture-patterns/frontend-patterns/vue-typescript.md) *(criar)*
- ESLint Config: `eslintrc.json` (atualizar para `no-explicit-any: error`)

## 🚫 Por que não foi resolvido agora

1. Alto risco de regressão: afeta 40+ componentes e 12+ serviços
2. Requer refatoração em cascata (API → Composables → Components)
3. Necessário consenso de design para Zod schemas compartilhados
4. Teste E2E deve rodar com confiança antes de merge

---

> 🔗 **Veja também**: [Pages Consolidation](02--pages-duplication.md) • [Module Structure](03--module-structure-completion.md)
