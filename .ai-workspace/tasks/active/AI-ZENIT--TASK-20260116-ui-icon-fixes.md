---
type: task
status: in_progress
priority: medium
owner: AI-ZENIT
start_date: 2026-01-16
epic_id: UI-POLISH
---

# Correção de Ícones, Atributos de Componente e Erros de Console

> **Criado em**: 2026-01-16 | **Solicitante**: Usuario  
> **Resumo**: Corrigir ícone de tendência nos cards do Dashboard, registrar ícones faltantes, resolver alertas de non-props attributes no `FieldInput` e debugar erro 500 no Changelog.

## Contexto
O usuário reportou que ícones no rodapé dos cards estão aparecendo como círculos (indicando falha no carregamento do ícone correto). Além disso, o console está saturado de mensagens sobre ícones não encontrados e atributos extras passados para componentes que não os herdam. Há também um erro crítico (500) ao tentar marcar versões do changelog como vistas.

## 🗺️ Mapa de Contexto do Projeto

### 📚 Documentação Relacionada
- `.ai-doc/manual/10--agents/execution-checklist.md` – Guia de execução completa.
- `docs/40--tech-manual/20--project-architecture-patterns/frontend-patterns/ai-ui-guidelines.md` – Padrões de UI.

### 💻 Arquivos de Código Principais
- `resources/js/components/ui/Icon.vue` – Registro central de ícones.
- `resources/js/components/forms/FieldInput.vue` – Componente com erro de atributos.
- `resources/js/modules/dashboard/components/StatisticsCard.vue` (provável) – Cards do Dashboard.
- `app/Http/Controllers/Api/V1/ChangelogController.php` (provável) – Backend do Changelog.

## ✅ Checklist / Passo a Passo
- [x] **Fase 1: Identificação e Registro de Ícones**
  - [x] Identificar ícones faltantes no console (ex: "Send").
  - [x] Registrar ícones no `Icon.vue` via `icons.ts`.
- [x] **Fase 2: Ajuste de Interface (Dashboard)**
  - [x] Localizar cards do dashboard e corrigir o ícone de tendência (circulo -> seta/indicador).
- [x] **Fase 3: Correção de Atributos (FieldInput)**
  - [x] Ajustar `FieldInput.vue` para herdar atributos corretamente (inheritAttrs: false + v-bind="attrs").
- [x] **Fase 4: Debug do Changelog**
  - [x] Investigar o endpoint `api/v1/changelog/mark-multiple-viewed`.
  - [x] Corrigir erro 500 validando `business_id` no backend.
- [x] **Fase 5: Validação Final**
  - [x] Abrir navegador e coletar logs no dashboard e outros menus.
  - [x] Garantir que o console esteja limpo de erros de ícones e atributos.

## 📏 Definição de Pronto (DoD)
- [ ] Ícones aparecendo corretamente no Dashboard.
- [ ] Console sem warnings de "Icon not found".
- [ ] Console sem warnings de "Extraneous non-props attributes".
- [ ] Changelog marcando múltiplas versões sem erro 500.
- [ ] Laudo final gerado após navegação no Chrome.

## 📢 Observações Finais
Nenhuma observação no momento.
