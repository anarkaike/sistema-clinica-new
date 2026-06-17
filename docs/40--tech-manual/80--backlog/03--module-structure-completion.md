---
title: Débito · Completude de Estrutura de Módulos
subtitle: 03--module-structure-completion
description: 11 módulos frontend incompletos faltando `ui/`, `catalog/`, e/ou `utils/` — padronizar e consolidar.
author: Architecture Chapter
status: open
severity: MEDIUM
effort: 16 hours (1 semana)
last_updated: 2026-06-17
---

> 🏠 [Docs](../../../README.md) > [Tech Manual](../../README.md) > [Backlog](README.md) > Module Structure Completion

# 📦 Débito: Completude de Estrutura de Módulos

> ![Status](https://img.shields.io/badge/Status-Aberto-orange?style=flat-square) · ![Severidade](https://img.shields.io/badge/Severidade-MÉDIA-yellow?style=flat-square) · ![Esforço](https://img.shields.io/badge/Esforço-16h-yellow?style=flat-square)

## 🔎 Problema

O projeto define um padrão de módulo bem estruturado em `resources/js/modules/{entity}/`, mas **11 de 36 módulos** não seguem completamente:

```
✅ COMPLETO:
  modules/{entity}/
  ├── domain/
  │   ├── composables/
  │   ├── model.ts
  │   └── ...
  ├── data/
  │   ├── api.ts
  │   ├── types.ts
  │   └── ...
  ├── ui/           ← Alguns faltam
  │   ├── components/
  │   └── pages/
  ├── catalog/      ← Alguns faltam
  │   ├── index.ts
  │   └── constants.ts
  └── utils/        ← Alguns faltam

❌ INCOMPLETO (11 módulos):
  modules/{entity}/
  ├── domain/
  ├── data/
  ├── ... (FALTAM ui/, catalog/, utils/)
```

### Módulos Afetados

| Módulo | Status | Faltam | Ação |
| :--- | :--- | :--- | :--- |
| `sales` | 80% | `catalog/` incompleto | Consolidar constantes |
| `appointments` | 85% | `utils/` | Criar helpers |
| `patients` | 75% | `ui/components/` | Mover CardPatient.vue |
| `finances` | 60% | `catalog/`, `utils/` | Reorganizar |
| `services` | 80% | `ui/` | Mover ServiceForm |
| `auth` | 90% | Apenas `utils/` | Minor |
| `dashboard` | 50% | Tudo parcial | Reestruturar |
| `settings` | 70% | `catalog/` | Constants |
| `inventory` | 65% | `ui/`, `catalog/` | Consolidar |
| `reports` | 55% | `ui/`, `utils/` | Major refactor |
| `messaging` | 60% | `catalog/`, `utils/` | New structure |

## 📊 Dados do Débito

- **11 módulos incompletos** de 36 totais (~30%)
- **24+ componentes** soltos em `Pages/` que devem estar em `modules/{entity}/ui/components/`
- **16+ constants.ts/enums** espalhados que devem estar em `modules/{entity}/catalog/`
- **12+ helper functions** que devem estar em `modules/{entity}/utils/`

## ✅ Definição de Pronto (DoD)

### Phase 1: Audit & Planning
- [ ] Para cada módulo incompleto, documentar o que falta e onde os arquivos estão
- [ ] Criar mapping de "arquivo antigo" → "novo path"
- [ ] Confirmar que nenhum módulo importa circularmente

### Phase 2: Estrutura de Diretórios
- [ ] Criar diretórios faltantes: `modules/{entity}/ui/`, `/catalog/`, `/utils/`
- [ ] Mover componentes para `modules/{entity}/ui/components/`
- [ ] Mover constantes/enums para `modules/{entity}/catalog/`
- [ ] Mover helpers para `modules/{entity}/utils/`

### Phase 3: Índices & Exports
- [ ] Criar `modules/{entity}/index.ts` que exporta public API:
  ```typescript
  // modules/sales/index.ts
  export { useCreateSale, useSalesCart } from './domain/composables'
  export { createSaleRequest } from './domain/model'
  export { SalesCard, SalesList } from './ui/components'
  export { SALE_STATUSES, PAYMENT_METHODS } from './catalog'
  export { formatSaleTotal } from './utils'
  ```
- [ ] Cada subpasta tem seu próprio `index.ts` (star exports permitidas neste nível)

### Phase 4: Import Updates
- [ ] Atualizar todas as importações que referenciavam paths antigos
- [ ] Usar imports curtos: `import { SalesCard } from 'modules/sales'`
- [ ] Exemplo: `import SalesCard from '@/modules/sales/ui/components/SalesCard.vue'` → `import { SalesCard } from 'modules/sales'`

### Phase 5: Type Safety & Documentation
- [ ] Adicionar tsconfig paths para imports curtos:
  ```json
  {
    "compilerOptions": {
      "paths": {
        "modules/*": ["./resources/js/modules/*"]
      }
    }
  }
  ```
- [ ] Documentar novo structure no [Module Architecture](../20--project-architecture-patterns/frontend-patterns/module-architecture.md)

### Phase 6: Validation
- [ ] Rodar testes: nenhuma regressão em imports
- [ ] ESLint check: nenhuma circular dependency
- [ ] Testes E2E: todas features funcionam
- [ ] TypeScript type check: `vue-tsc --noEmit` sem erros

## 🎯 Resultado Esperado

```
resources/js/modules/
├── sales/
│   ├── domain/composables/
│   ├── data/
│   ├── ui/components/SalesCard.vue
│   ├── catalog/constants.ts
│   ├── utils/formatters.ts
│   └── index.ts ✅
├── appointments/
│   ├── domain/composables/
│   ├── data/
│   ├── ui/components/AppointmentForm.vue
│   ├── catalog/statuses.ts
│   ├── utils/dateHelpers.ts
│   └── index.ts ✅
└── ...

// Imports become clean:
import { SalesCard, useCreateSale } from 'modules/sales'
import { APPOINTMENT_STATUSES } from 'modules/appointments'
```

## 🔗 Recursos

- Module Architecture: [Frontend Module Structure](../20--project-architecture-patterns/frontend-patterns/module-architecture.md)
- Import Strategy: [TypeScript Paths](../../30--adr/typescript-import-strategy.md) *(criar se não existir)*

## 🚫 Por que não foi resolvido agora

1. Refatoração em cascata: mover arquivos requer atualizar imports em 50+ lugares
2. Risk de circular dependencies se moving não for cuidadoso
3. Need validação de types após cada move
4. Melhor agrupado com Pages Consolidation para evitar double-refactor

---

> 🔗 **Veja também**: [Pages Duplication](02--pages-duplication.md) • [Composables Refactor](04--composables-refactor.md)
