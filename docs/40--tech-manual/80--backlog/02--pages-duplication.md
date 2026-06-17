---
title: Débito · Consolidação de Pages Duplicadas
subtitle: 02--pages-duplication
description: Eliminação de 8 implementações duplicadas de páginas (Pages vs NewPages vs NewPage) que causam confusão de rotas e inconsistência de UI.
author: Architecture Chapter
status: open
severity: HIGH
effort: 24 hours (1-2 semanas)
last_updated: 2026-06-17
---

> 🏠 [Docs](../../../README.md) > [Tech Manual](../../README.md) > [Backlog](README.md) > Pages Duplication

# 🔀 Débito: Consolidação de Pages Duplicadas

> ![Status](https://img.shields.io/badge/Status-Aberto-orange?style=flat-square) · ![Severidade](https://img.shields.io/badge/Severidade-ALTA-red?style=flat-square) · ![Esforço](https://img.shields.io/badge/Esforço-24h-yellow?style=flat-square)

## 🔎 Problema

Duas ou mais implementações da **mesma página** existem em locations diferentes, causando:

- **Ambiguidade de rotas**: `routes/web.php` aponta para `Pages/Appointments` enquanto código antigo reference `/Pages/OldAppointments`
- **UI inconsistente**: formulários e layouts divergem entre implementações
- **Duplicação de lógica**: mesmo composable/hook implementado em 2+ places
- **Dificuldade de maintenance**: corrigir um bug exige saber qual versão está "ativa"

### Exemplos Encontrados

| Entidade | Paths | Status |
| :--- | :--- | :--- |
| Appointments | `Pages/Appointments/`, `Pages/NewPages/Appointments/` | **Ambos routed** |
| Patients | `Pages/Patients/`, `Pages/NewPage/Patients/` | **Ambos routed** |
| Sales | `Pages/Sales/`, `Pages/NewPages/Sales/` | **Ambos routed** |
| Services | `Pages/ServiceCategories/`, `Pages/NewPages/Services/` | **Ambos routed** |
| Business Settings | `Pages/Settings/`, `Pages/NewPages/BusinessSettings/` | **Parcial** |
| Finance Reports | `Pages/FinanceReports/`, `Pages/Finance/Reports/` | **Parcial** |

### Padrão de Confusão

```
routes/web.php:
  Route::get('/appointments', InertiaController::routeAppointments(...)) → Pages/Appointments/Index.vue
  Route::get('/appointments-new', ...) → Pages/NewPages/Appointments/Index.vue

Navigation.vue:
  <Link href="/appointments"> → Pages/Appointments (ANTIGA)
  <Link href="/appointments-new"> → Pages/NewPages/Appointments (NOVA)
```

## 📊 Dados do Débito

**Total de Pages Duplicadas**: 8 entidades
**Total de Arquivos Duplicados**: 24+ componentes, 16+ composables/hooks

### Quebra de Estrutura de Diretórios

```
resources/js/Pages/
├── Appointments/         ← VELHA (v1)
│   ├── Index.vue
│   ├── Show.vue
│   └── Form.vue
├── NewPages/            ← TRANSIÇÃO (v2)
│   ├── Appointments/
│   │   ├── Index.vue
│   │   └── Form.vue
├── NewPage/             ← INCOMPLETA (v3 - nomenclatura singular)
│   ├── Patients/
│   └── ...
```

## ✅ Definição de Pronto (DoD)

### Phase 1: Auditoria & Decisão de Versão
- [ ] Para cada página duplicada, identificar qual versão (Pages vs NewPages vs NewPage) é a **canônica** (mais features, mais bem mantida)
- [ ] Documentar decisão em ADR: "Pages Consolidation Decision v1.0"
- [ ] Testar **canônica** em browser para confirmar funcionalidade

### Phase 2: Unificação de Componentes
- [ ] Copiar arquivo de pages canônica para `resources/js/Pages/{Entity}/` (remover o "New" ou "NewPage" prefixo)
- [ ] Merge lógica se houver divergências significativas entre versões (ex: formulários com fields diferentes)
- [ ] Confirmar com Zod schema que ambas versões suportam mesmo contract

### Phase 3: Unificação de Hooks/Composables
- [ ] Para cada `{entity}/composables/` ou `{entity}/hooks/`, unificar se múltiplas versões existem
- [ ] Mover para `modules/{entity}/domain/composables/` (padrão do projeto)
- [ ] Atualizar imports em páginas consolidadas

### Phase 4: Rota Atualização & Redirecionamento
- [ ] Atualizar `routes/web.php` para apontar todas as rotas para páginas consolidadas
- [ ] Adicionar deprecated route redirects por **3 releases** mínimo:
  ```php
  // ⚠️ Deprecated — redirect to unified path
  Route::get('/appointments-new', fn() => redirect('/appointments'));
  ```
- [ ] Atualizar `Navigation.vue` para usar rotas consolidadas

### Phase 5: Limpeza & Validação
- [ ] Deletar antigas páginas (manualmente, com git log para referência)
- [ ] Executar testes E2E: deve passar com 100% dos fluxos (appointements, patients, sales, etc.)
- [ ] Verificar no browser: navegação, links, forms funcionam
- [ ] **Zero breaking changes** nas APIs de rotas

## 🎯 Resultado Esperado

```
resources/js/Pages/         ← ÚNICO source of truth
├── Appointments/Index.vue
├── Appointments/Show.vue
├── Appointments/Form.vue
├── Patients/Index.vue
├── Patients/Form.vue
├── Sales/Index.vue
├── Sales/Form.vue
├── Services/Index.vue
└── ...

routes/web.php:
Route::get('/appointments', [AppointmentController::class, 'index']); ✅
Route::get('/patients', [PatientController::class, 'index']);     ✅
// sem ambiguidade
```

## 🚨 Padrão de Nomes a Evitar

- ❌ `Pages/Appointments/` + `Pages/NewPages/Appointments/`
- ❌ `Pages/Patients/` + `Pages/NewPage/Patients/` (inconsistente: NewPages vs NewPage)
- ✅ `Pages/Appointments/` (singular, apenas uma)
- ✅ Versioning via git: se refactor needed, cria nova branch/PR

## 🔗 Recursos

- ADR Template: [Architecture Decision Records](../30--adr/README.md)
- Pages Structure: [Pages & Layouts](../20--project-architecture-patterns/frontend-patterns/pages-routing.md)
- Inertia Routing: [Routing with Inertia](../20--project-architecture-patterns/backend-patterns/routing.md)

## 🚫 Por que não foi resolvido agora

1. Requer decisão de qual versão é "canônica" (produto decision)
2. Risk de regressions: mudança de rotas afeta navegação global
3. Necessário teste E2E completo antes de deletar páginas antigas
4. Alguma lógica divergente entre versões pode exigir manual merge

---

> 🔗 **Veja também**: [Type Safety Migration](01--type-safety-migration.md) • [Module Structure](03--module-structure-completion.md) • [Composables Refactor](04--composables-refactor.md)
