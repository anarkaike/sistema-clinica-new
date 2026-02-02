# ♻️ Refactor Status Lookups (Dynamic)

**Status**: Active
**Assignee**: AI-TURING
**Created**: 2026-01-23

## 📍 Contexto
O código atual em `ListUsers.vue` utiliza mapas estáticos (hardcoded) para definir labels e cores dos status de usuário. Isso viola o padrão de arquitetura do projeto, que exige o uso de **Lookups Dinâmicos**.

## 🎯 Objetivo
Substituir a lógica hardcoded por chamadas aos composables de Lookup, garantindo que novos status ou mudanças de cor no backend reflitam automaticamente no frontend.

## 📝 Plano de Ação
- [ ] **Investigação**:
    - [ ] Ler `docs/` sobre Lookups.
    - [ ] Analisar `resources/js/modules/users/data/lookups.ts`.
    - [ ] Verificar `resources/js/modules/lookups` (se existir).
- [ ] **Refatoração**:
    - [ ] Importar composable de status em `ListUsers.vue`.
    - [ ] Criar computed/helpers para resolver Label e Cor/Badge dinamicamente.
    - [ ] Remover código hardcoded.
- [ ] **Validação**:
    - [ ] Verificar se os badges renderizam corretamente.

## 🔍 Evidências
- Feedback do usuário apontando as linhas 68-87 de `ListUsers.vue`.
