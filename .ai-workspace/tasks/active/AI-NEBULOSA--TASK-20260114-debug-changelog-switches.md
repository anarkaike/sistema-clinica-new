---
type: task
status: in_progress
priority: high
owner: AI-NEBULOSA
start_date: 2026-01-14
epic_id: EPIC-debug-changelog
---

# 🚀 Depuração de Isolamento de Switches no Changelog

> **Criado em**: 2026-01-14 | **Solicitante**: User  
> **Resumo**: Resolver falhas nos testes E2E de isolamento de switches (Testado/Lido) no modal de changelog.

## Contexto
Os testes em `changelog-switches-isolation.spec.ts` estão instáveis. O principal sintoma é que, embora o modal abra e detecte as versões, os seletores de switches falham (reportando 0 switches encontrados). Além disso, foram encontrados erros de rota (405/404) para alguns endpoints do changelog.

## 🗺️ Mapa de Contexto do Projeto

### 📚 Documentação Relacionada
- `.ai-doc/manual/10--agents/execution-checklist.md` – Checklist de execução completa
- `docs/40--tech-manual/20--project-architecture-patterns/tests-patterns/playwright.md` – Padrões de teste Playwright

### 💻 Arquivos de Código Principais
- `tests/playwright/changelog/changelog-switches-isolation.spec.ts` – Teste em progresso
- `tests/playwright/page-objects/ChangelogModalPage.ts` – Page Object do modal
- `resources/js/components/ChangelogModal.vue` – Componente frontend
- `routes/api.php` – Definição das rotas backend

## ✅ Checklist / Passo a Passo
- [x] Corrigir rota `v1/changelog/{version}/data` de POST para GET.
- [ ] Inspecionar o DOM do ChangelogModal em tempo real para validar seletores.
- [ ] Atualizar `ChangelogModalPage.ts` com seletores mais robustos (data-switch).
- [ ] Adicionar interceptação consistente para `update-status` nos testes.
- [ ] Validar todos os 5 casos de teste para os switches "Testado" e "Lido".

## 📏 Definição de Pronto (DoD)
- [ ] Teste `changelog-switches-isolation.spec.ts` passa 100% (Chromium).
- [ ] Nenhum log de erro "404/405" nas rotas do changelog no console do navegador.
- [ ] Seletores resilientes implementados no Page Object.

## 📢 Observações Finais
Riscos: A lentidão no carregamento dos dados da API no modal pode causar timeouts se não houver esperas explícitas.
