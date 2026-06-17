---
title: Débito · Refatoração de Composables (Separation of Concerns)
subtitle: 04--composables-refactor
description: 8 composables com responsabilidades bloated — dividir em Single Responsibility, tipar, documentar.
author: Architecture Chapter
status: open
severity: MEDIUM
effort: 20 hours (1-2 semanas)
last_updated: 2026-06-17
---

> 🏠 [Docs](../../../README.md) > [Tech Manual](../../README.md) > [Backlog](README.md) > Composables Refactor

# 🔧 Débito: Refatoração de Composables

> ![Status](https://img.shields.io/badge/Status-Aberto-orange?style=flat-square) · ![Severidade](https://img.shields.io/badge/Severidade-MÉDIA-yellow?style=flat-square) · ![Esforço](https://img.shields.io/badge/Esforço-20h-yellow?style=flat-square)

## 🔎 Problema

Alguns composables fazem **demais**: gerenciam estado, validação, API calls, transformações e logging numa única função, violando Single Responsibility Principle:

### Exemplos Encontrados

| Composable | LOC | Responsabilidades | Problema |
| :--- | :--- | :--- | :--- |
| `useSalesCart` | 180 | Carrinho, validação, API, formatação, cache | Difícil testar, usar ou estender |
| `useAppointmentForm` | 160 | Formulário, agendamento, conflitos, notificações | Acoplado a UI |
| `usePatientData` | 140 | Fetch, cache, transform, sync, dedup | Não reutilizável |
| `useFinanceReports` | 200+ | Queries, agregação, export, formatting | Monolítico |
| `useAuthToken` | 95 | Auth, refresh, localStorage, API headers | Spread responsibilities |
| `useNotificationCenter` | 120 | Queue, rendering, persistence, analytics | Mixed concerns |
| `useDashboardMetrics` | 150 | Fetch, calculate, cache, display | Tightly coupled |
| `useModuleSettings` | 110 | Load, validate, save, reload | Could be split |

### Exemplo Problemático

```typescript
// ❌ sales/domain/composables/useSalesCart.ts (180 LOC)
export const useSalesCart = () => {
  // ❌ 1. Estado do carrinho
  const items = ref<CartItem[]>([])
  const total = computed(() => items.value.reduce(...))
  const discount = ref(0)
  
  // ❌ 2. Validação (deveria ser separado)
  const validateItem = (item: any) => {
    if (!item.serviceId) throw new Error(...)
    if (item.quantity < 1) throw new Error(...)
    // 30 linhas de validação
  }
  
  // ❌ 3. API calls (deveria ser separado)
  const submitCart = async () => {
    const response = await api.post('/sales', { items, discount })
    localStorage.setItem('cart', JSON.stringify(items.value))
  }
  
  // ❌ 4. Transformações (deveria ser separado)
  const formatForAPI = () => ({ ... })
  const formatForDisplay = () => ({ ... })
  
  // ❌ 5. Analytics (deveria ser separado)
  const logCartUpdate = () => {
    console.log('cart changed', items.value.length)
  }
  
  return { items, total, discount, validateItem, submitCart, ... }
}

// ❌ Hard to:
// - Test: needs mocking API, localStorage, validation
// - Reuse: can't extract just "validation" logic
// - Type: props that are functions with multiple signatures
```

## 📊 Dados do Débito

- **8 composables** com responsibilities bloated
- **180+ LOC avg** por composable (target: 60-80 LOC)
- **5-8 responsabilidades** por composable (target: 1-2)
- **40+ places** usando esses composables (risk de regressão)

## ✅ Definição de Pronto (DoD)

### Phase 1: Audit & Design
- [ ] Para cada composable listado, criar um ADR:
  - Responsabilidades atuais
  - Como dividir (exemplo: `useSalesCart` → `useCartState`, `useCartValidation`, `useCartAPI`)
  - Interfaces esperadas entre split composables
- [ ] Code review do design com team

### Phase 2: Split & Rewrite
- [ ] Criar novo composables com Single Responsibility:
  ```typescript
  // ✅ sales/domain/composables/
  
  // 1. State management
  export const useCartState = () => {
    const items = ref<CartItem[]>([])
    const discount = ref(0)
    const total = computed(() => ...)
    return { items, discount, total }
  }
  
  // 2. Validation logic
  export const useCartValidation = () => {
    const validate = (item: CartItem): ValidationError[] => {
      // pure validation, no side effects
    }
    return { validate }
  }
  
  // 3. API integration
  export const useCartAPI = (state: CartState) => {
    const submit = async () => {
      const response = await api.post('/sales', formatForAPI(state))
      return response.data
    }
    return { submit }
  }
  
  // 4. Convenience wrapper (optional)
  export const useSalesCart = () => {
    const state = useCartState()
    const validation = useCartValidation()
    const api = useCartAPI(state)
    
    return { state, validation, api }
  }
  ```

- [ ] Each new composable < 80 LOC
- [ ] Each returns 1-2 related concerns
- [ ] Pure functions where possible (validation, formatting)

### Phase 3: Type Safety
- [ ] Tipar todas as interfaces:
  ```typescript
  interface CartItem {
    serviceId: number
    quantity: number
    unitPrice: Money
  }
  
  interface ValidationError {
    field: keyof CartItem
    message: string
  }
  
  const validate = (item: CartItem): ValidationError[]
  ```
- [ ] Use Zod for runtime validation where applicable

### Phase 4: Testing
- [ ] Unit tests para cada composable:
  - `useCartState`: state mutations
  - `useCartValidation`: validation logic (pure, no mocks)
  - `useCartAPI`: API calls (with mocks)
  
- [ ] Integration tests: composables working together
- [ ] Zero regressions em existing code que usa `useSalesCart`

### Phase 5: Documentation & Deprecation
- [ ] Deprecate old composable with JSDoc:
  ```typescript
  /**
   * @deprecated Use useCartState + useCartValidation + useCartAPI instead
   * Migration guide: docs/migration/composables-split.md
   */
  export const useSalesCart = () => { ... }
  ```
- [ ] Documento de migration
- [ ] Support deprecated version para 1-2 releases

### Phase 6: Gradual Adoption
- [ ] Update 30% of calling code to use new split composables
- [ ] Confirm no regressions
- [ ] Remove deprecated wrapper
- [ ] Update remaining 70% in follow-up PR

## 🎯 Resultado Esperado

```typescript
// ✅ Clean, reusable composables
import { useCartState } from 'modules/sales'
import { useCartValidation } from 'modules/sales'
import { useCartAPI } from 'modules/sales'

export const SaleForm = () => {
  const { items, discount } = useCartState()
  const { validate } = useCartValidation()
  
  const onAddItem = (item: CartItem) => {
    const errors = validate(item)
    if (errors.length === 0) {
      items.value.push(item)
    }
  }
  
  // Simple, testable, reusable
}
```

## 🔗 Recursos

- Vue 3 Composables Best Practices: [Composables Guide](../20--project-architecture-patterns/frontend-patterns/composables.md)
- Single Responsibility: [SOLID Principles in Vue](../../30--adr/solid-principles-vue.md) *(criar)*
- Testing Composables: [Testing Patterns](../tests-patterns/frontend-testing.md)

## 🚫 Por que não foi resolvido agora

1. Refatoração complexa: cada composable split require design discussion
2. Risk de regressions: 40+ places depend on current interfaces
3. Need incremental migration strategy (deprecation path)
4. Better done after Type Safety migration (using new types)

---

> 🔗 **Veja também**: [Type Safety Migration](01--type-safety-migration.md) • [Module Structure](03--module-structure-completion.md)
