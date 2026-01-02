---
type: analysis-rfc
title: Plano - Estruturação do cache .ai-doc/contexts
description: Estratégia para assimilar intenção do usuário, definir taxonomia escalável e preencher ~100 contextos úteis para agentes IDE.
author: AI-LinceGalactico
updated: 2025-12-29 00:58
status: active
---

## Contexto
- Usuário criou a pasta e arquivos vazios de forma ad-hoc;
- README atual descreve intenção geral, porém precisa de expansão, estrutura e instruções de manutenção;
- Agentes IDE demandam acesso rápido a contextos especializados (backend, frontend, processos, infraestrutura, padrões).

## Análise Profunda

### 🎯 Objetivo
Transformar `.ai-doc/contexts/` em um repositório organizado de fragmentos contextualizados, com taxonomia clara, templates consistentes e pelo menos 100 arquivos úteis a agentes.

### ✅ Checklist Operacional
1. **Fundação**
   - [ ] Assimilar intenção do README e requisitos implícitos (tokens, granularidade, uso em cache).
   - [ ] Definir taxonomia + template padrão de contexto (seções mínimas, tags, metadata).
2. **Execução**
   - [ ] Planejar lista de ~100 contextos (módulos, camadas, fluxos, processos operacionais).
   - [ ] Preencher/atualizar README explicando propósito, convenções, manutenção e automação futura.
   - [ ] Criar e preencher todos os arquivos do diretório seguindo template, priorizando hierarquia coerente.
3. **Encerramento**
   - [ ] Registrar próximos passos (automatização, índices, integração com planos) e atualizar identidades/Break Room se necessário.

### 🔭 Métricas de Sucesso
- Pasta possui >=100 arquivos preenchidos com conteúdo significativo (sumário duplo + seções aplicáveis).
- Nomeação consistente `domínio--subdomínio.context.md`.
- README inclui diretrizes de geração/uso.
- Checklist desta página marcado como concluído ao final.

---

## 📐 Template Padrão de Arquivo de Contexto

### Frontmatter obrigatório
```yaml
---
title: [Nome curto e direto do contexto]
description: [Resumo de 1 frase]
source_docs:
  - docs/40--tech-manual/...
tags:
  - backend
  - controllers
tokens_est: 450
last_updated: YYYY-MM-DD HH:MM
status: stable|draft|deprecated
---
```

### Seções mínimas
1. **`## 🧭 Snapshot Rápido`** — 3 bullets: quando usar, principais inputs, principais saídas.
2. **`## 📚 Contexto Essencial`** — parágrafos curtos com a narrativa principal (máx. 4).
3. **`## 🔐 Regras & Convenções`** — lista com validações, limites, invariantes.
4. **`## 🧪 Casos & Exemplos`** — blocos pequenos (`code` ou passo a passo) com exemplos de uso (quando aplicável).
5. **`## 🔗 Referências`** — links cruzados (docs internos, rotas, comandos, PRs).
6. **`## ✅ Checklist Rápido`** — 3‑5 itens binários para validar se o contexto foi aplicado.

> 💡 **Formato curto**: 450‑650 tokens por arquivo, frases diretas, evitar redundância. Sempre citar arquivos/regiões reais com referência `@path#L1-L20` quando disponível.

---

## 🏷️ Taxonomia & Convenções

| Campo | Regra |
| --- | --- |
| **Nome do arquivo** | `domínio--subdomínio.context.md` (lowercase, `--` para separar nível 1 e 2, `-` para detalhes adicionais). |
| **Domínios principais** | `project`, `architecture`, `domain`, `backend`, `frontend`, `infra`, `data`, `testing`, `ops`, `docs`. |
| **Subdomínios** | Descrevem módulo/processo específico. Ex.: `domain--appointments`, `frontend--offline-first`, `infra--queues-workers`. |
| **Localização** | Todos em `.ai-doc/contexts/`. |
| **Tags** | Sempre incluir domínio + subdomínio + tecnologia (ex.: `["backend","laravel","controllers"]`). |
| **Atualização** | Sempre atualizar `last_updated` + citar responsável no log/Break Room quando houver mudança relevante. |

> 📏 **Objetivo**: facilitar busca por `domínio` + `tags`, padronizando consulta para agentes IDE.

---


## 💡 Conclusões & Solução Recomendada

*   Análise concluída. Verifique o histórico ou tarefas geradas.


## 📜 Histórico de Alterações

| Data | Versão | Autor | Descrição |
| :--- | :---: | :--- | :--- |
| 2025-12-29 20:10 | 1.1.0 | AI-LinceGalactico / Junio | Padronização da estrutura (Contexto/Análise Profunda) e adição de histórico. |

---

## 🗂️ Backlog de Contextos (100 itens)

### 1. Projeto & Governança (5)
1. **`project--vision.context.md`** — Declara visão macro, pilares estratégicos e restrições globais.
2. **`project--roadmap.context.md`** — Marcos trimestrais, critérios de prioridade e dependências maiores.
3. **`project--governance.context.md`** — Papéis, responsáveis e ciclos de revisão técnica.
4. **`project--communication.context.md`** — Canais oficiais, cadência de handoffs e protocolo de updates.
5. **`project--metrics.context.md`** — KPIs chave (SLA médico, taxa de no-show, MTTR) e onde medi-los.

### 2. Arquitetura & Padrões (10)
6. **`architecture--layers.context.md`** — Visão 3 camadas (Domain, Application, Infra) e contratos.
7. **`architecture--service-layer.context.md`** — Regras para Services (injeção, pureza, side-effects).
8. **`architecture--repositories.context.md`** — Convenções para Repositories, caching e fallbacks.
9. **`architecture--form-requests.context.md`** — Estrutura, validações e mensagens em FormRequests.
10. **`architecture--events-listeners.context.md`** — Quando emitir eventos, idempotência, retries.
11. **`architecture--policies-authorization.context.md`** — Padrões de autorização, gates e roles.
12. **`architecture--queue-jobs.context.md`** — Estrutura de Jobs, monitors, DLQ.
13. **`architecture--api-versioning.context.md`** — Estratégia de versionamento e compatibilidade.
14. **`architecture--multi-tenancy.context.md`** — Limites de tenant, segregação de dados, scoping.
15. **`architecture--caching.context.md`** — Níveis de cache (request, app, infra) e invalidadores.

### 3. Domínios de Negócio (20)
16. **`domain--auth.context.md`** — Fluxos de login, MFA, reset.
17. **`domain--users.context.md`** — Perfis, roles, permissões compostas.
18. **`domain--patients.context.md`** — Estrutura de cadastro, LGPD, consentimentos.
19. **`domain--medical-records.context.md`** — Evolução, anexos, versionamento.
20. **`domain--appointments.context.md`** — Criação, reagendamentos, conflitos.
21. **`domain--schedules.context.md`** — Agendas por profissional e recurso.
22. **`domain--rooms.context.md`** — Salas, equipamentos e disponibilidade.
23. **`domain--services.context.md`** — Procedimentos, pacotes e regras de cobrança.
24. **`domain--pricing.context.md`** — Tabelas, descontos e cupons.
25. **`domain--billing.context.md`** — Faturamento, notas fiscais, d+.
26. **`domain--payments.context.md`** — Gateways, conciliação, reembolsos.
27. **`domain--insurance.context.md`** — Convênios, autorizações, glosas.
28. **`domain--inventory.context.md`** — Materiais, lotes, alertas.
29. **`domain--labs.context.md`** — Integração com laboratórios, resultados.
30. **`domain--prescriptions.context.md`** — Prescrições digitais, assinatura.
31. **`domain--anamnesis.context.md`** — Questionários, respostas, escopos.
32. **`domain--evolution-notes.context.md`** — Notas clínicas, assinaturas, auditoria.
33. **`domain--integrations-whatsapp.context.md`** — Fluxos Evolution/WhatsApp e limites.
34. **`domain--integrations-telemed.context.md`** — Telemedicina, vídeo, gravações.
35. **`domain--notifications.context.md`** — Emails, SMS, push, template engine.

### 4. Backend Técnico (10)
36. **`backend--controllers.context.md`** — Padrão controller actions, middlewares, responses.
37. **`backend--requests.context.md`** — Criação, autorizadores, sanitização.
38. **`backend--resources-transformers.context.md`** — JSON Resources, paginations, includes.
39. **`backend--observers.context.md`** — Eventos de modelo, gatilhos e side-effects.
40. **`backend--policies.context.md`** — Uso prático das Policies citadas no domínio.
41. **`backend--validation-rules.context.md`** — Regras customizadas e reuso.
42. **`backend--exceptions.context.md`** — Handler, classes custom e mapeamento HTTP.
43. **`backend--logging.context.md`** — Stack Monolog, contextos, correlação.
44. **`backend--api-error-handling.context.md`** — Padrões de erro, payload e i18n.
45. **`backend--feature-toggles.context.md`** — Flags, rollout progressivo e fallback.

### 5. Frontend (15)
46. **`frontend--inertia-layouts.context.md`** — Layouts base, slots e composição.
47. **`frontend--vue-components.context.md`** — Convenções para componentes globais.
48. **`frontend--forms.context.md`** — FormKit/FieldInput, validações em tempo real.
49. **`frontend--tables.context.md`** — DataTables custom + paginação.
50. **`frontend--charts.context.md`** — Uso do Apex, padrões de cores.
51. **`frontend--state-management.context.md`** — Pinia/store modules, caching.
52. **`frontend--routing.context.md`** — Ziggy/Inertia, guards e breadcrumbs.
53. **`frontend--auth-flows.context.md`** — Sessões, remember-me, 2FA UI.
54. **`frontend--notifications.context.md`** — Toasts, modais, central de alertas.
55. **`frontend--offline-first.context.md`** — Estratégias PWA, delta-sync.
56. **`frontend--design-system.context.md`** — Tokens Tailwind v4, tipografia, cores.
57. **`frontend--accessibility.context.md`** — Requisitos WCAG, leitores de tela.
58. **`frontend--testing.context.md`** — Vitest + Testing Library.
59. **`frontend--performance.context.md`** — Lazy load, code-splitting, métricas.
60. **`frontend--internationalization.context.md`** — i18n JSON, fallback e revisão.

### 6. Infra & DevOps (10)
61. **`infra--environments.context.md`** — Matriz dev/stage/prod + variáveis.
62. **`infra--deploy-render.context.md`** — Pipeline Render, env vars e healthcheck.
63. **`infra--deploy-vercel.context.md`** — Deploy SPA/landing no Vercel.
64. **`infra--nginx.context.md`** — Regras do reverse proxy e headers.
65. **`infra--queues-workers.context.md`** — Config Horizon, autoscaling.
66. **`infra--scheduler-cron.context.md`** — Tarefas agendadas e monitoramento.
67. **`infra--monitoring.context.md`** — Logs centralizados, alertas, dashboards.
68. **`infra--secrets-management.context.md`** — Padrões `.env`, Vault/KMS.
69. **`infra--backups.context.md`** — Estratégia de backup de dados e restore.
70. **`infra--ci-cd.context.md`** — Pipelines GitHub Actions, gates de qualidade.

### 7. Dados & Migrations (10)
71. **`data--migrations.context.md`** — Convenções de versionamento e rollback seguro.
72. **`data--seeders.context.md`** — Seeders determinísticos e específicos por ambiente.
73. **`data--factories.context.md`** — Factories alinhadas com testes e dados reais.
74. **`data--indexes.context.md`** — Política de índices, nomeação e monitoramento.
75. **`data--relationships.context.md`** — Regras para belongsToMany, morphs e sync.
76. **`data--audit-log.context.md`** — ActivityLog e rastreabilidade.
77. **`data--soft-deletes.context.md`** — Estrutura, recuperação e implicações.
78. **`data--multi-tenant.context.md`** — Particionamento lógico, scopes.
79. **`data--reports.context.md`** — Geração de relatórios e agregações pesadas.
80. **`data--etl.context.md`** — Fluxos de import/export, limites e validações.

### 8. QA & Testes (8)
81. **`testing--phpunit.context.md`** — Organização de suites e helpers.
82. **`testing--feature-tests.context.md`** — Estratégia para endpoints críticos.
83. **`testing--integration.context.md`** — Testes cruzando domínio e integrações.
84. **`testing--playwright.context.md`** — Estrutura, auth fixtures, screenshots.
85. **`testing--vitest.context.md`** — Cobertura de componentes e stores.
86. **`testing--smoke-suites.context.md`** — Verificações rápidas pós-deploy.
87. **`testing--test-data.context.md`** — Geração e reciclagem de dados sintéticos.
88. **`testing--observability-hypothesis.context.md`** — Como investigar bugs com logs/metrics.

### 9. Operações & Processos (7)
89. **`ops--incident-response.context.md`** — Runbook de incidentes e escalonamento.
90. **`ops--release-process.context.md`** — Checklists pré/pós release.
91. **`ops--support-playbook.context.md`** — Tratamento de tickets e SLAs.
92. **`ops--task-lifecycle.context.md`** — Fluxo docs → task → plano → entrega.
93. **`ops--break-room-protocol.context.md`** — Como registrar insights e bloqueios.
94. **`ops--handoff.context.md`** — Transferência entre agentes (estrutura).
95. **`ops--retro-template.context.md`** — Modelo de retrospectiva técnica.

### 10. Automação & Documentação (5)
96. **`docs--ai-rules-sync.context.md`** — Uso do `update-ai-rules.js` e alvos.
97. **`docs--task-template.context.md`** — Como preencher `TPL--TASK--feature.md`.
98. **`docs--plan-template.context.md`** — Aplicação de `TPL--DOC--analysis-rfc.md`.
99. **`docs--changelog-process.context.md`** — Fluxo `docs/20--changelog`.
100. **`docs--context-cache-maintenance.context.md`** — Manutenção do cache, geração em lote e automações futuras.


## ✅ Resolução Final — 2026-01-02

**Status**: Concluída por Cleanup  
**Agente**: AI-SAKURA (processando)  
**Resultado**: Analysis arquivado pós-execução

### 📋 Sumário
- **Tipo**: Arquivo de analysis/plan
- **Motivo**: Sistema de tasks organizado, analysis não mais necessário
- **Ação**: Arquivado para manter estrutura limpa

---
*Analysis movido para done em 2026-01-02 por AI-SAKURA*
