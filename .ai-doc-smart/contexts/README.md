---
title: Cache de Contextos para Agentes IDE
description: Guia para criação, manutenção e automação dos fragmentos em `.ai-doc-smart/contexts/`.
updated: 2025-12-29 01:30
status: active
---

# 📚 Context Cache

Esta pasta abriga **fragmentos curtos e reutilizáveis de contexto**. Cada arquivo resume um assunto específico (ex.: “Backend · Regras de FormRequest”) em até duas telas, servindo como cache quente para agentes IDE (Cascade, Cursor, Trae, etc.).

## 🎯 Objetivos
- Reduzir tokens lidos por sessão, oferecendo recortes hiperfocados.
- Facilitar combinação dinâmica de múltiplos contextos durante prompts.
- Manter o time alinhado sobre padrões (Laravel 12, Inertia v2, Tailwind v4, PWA, domínio Alpha Clinic).

> ℹ️ **Granularidade**: É preferível ter 100 arquivos curtos a 10 arquivos gigantes. Fragmentos menores permitem montar respostas sob demanda sem reprocessar docs inteiros.

## ⚙️ Como Produzir um Contexto
1. **Escolha um slug** seguindo `domínio--subdomínio.context.md`.
2. **Abra o arquivo** (crie se não existir) dentro de `.ai-doc-smart/contexts/`.
3. **Cole o template abaixo**, preenchendo frontmatter + seções.
4. **Referencie fontes reais** com `@arquivo#Lx-Ly`.
5. **Atualize `last_updated`** e registre no Break Room se for mudança relevante.

## 🧩 Template Obrigatório
```markdown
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

## 🧭 Snapshot Rápido
- Quando usar:
- Inputs principais:
- Saídas/resultados:

## 📚 Contexto Essencial
[Até 4 parágrafos curtos com a narrativa principal.]

## 🔐 Regras & Convenções
- Regra 1
- Regra 2

## 🧪 Casos & Exemplos
```php
// Quando aplicável, inclua trecho curto
```

## 🔗 Referências
- @docs/...
- PR #123

## ✅ Checklist Rápido
- [ ] Premissa A confirmada
- [ ] Passos críticos aplicados
- [ ] Logs/monitoramento configurados
```

> 🔁 **Extensões permitidas**: adicionar seções auxiliares (ex.: “Riscos”, “To-Dos”). Nunca remova as seções padrão para manter previsibilidade.

## 🏷️ Taxonomia Oficial

| Campo | Regra |
| --- | --- |
| **Nome do arquivo** | `domínio--subdomínio.context.md` (lowercase, `--` para separar nível 1 e `-` para detalhes). |
| **Domínios principais** | `project`, `architecture`, `domain`, `backend`, `frontend`, `infra`, `data`, `testing`, `ops`, `docs`. |
| **Tags** | Sempre inclua o domínio, camada e tecnologia (ex.: `["backend","laravel","controllers"]`). |
| **Meta** | `tokens_est` entre 450‑650; `status` indica maturidade (draft/stable/deprecated). |
| **Referências** | Cite arquivos reais (`@path#L1-L20`) ou PRs. |

## 📚 Backlog Prioritário (100 arquivos)
Consulte a listagem completa em `docs/80--analyses-wip/AI-LinceGalactico--PLAN-20251229-context-cache.md`. Ela cobre 10 macro-grupos (Projeto, Arquitetura, Domínios, Backend, Frontend, Infra, Dados, QA, Operações, Docs) com slugs prontos.

### Atalhos por Grupo
- **Project**: visão, roadmap, governança, métricas.
- **Architecture**: layers, service layer, repositories, caching.
- **Domain**: auth, patients, appointments, billing, integrações.
- **Backend**: controllers, requests, observers, logging, feature toggles.
- **Frontend**: layouts Inertia, componentes Vue, PWA/offline-first, design tokens.
- **Infra**: environments, deploy Render/Vercel, queues, monitoring, backups.
- **Data**: migrations, seeders, factories, audit log, ETL.
- **Testing**: PHPUnit, integration, Playwright, smoke suites.
- **Ops**: incident response, release process, support handoff, retros.
- **Docs/Automation**: ai-rules-sync, templates de task/plan, manutenção do cache.

## 🔄 Fluxo de Manutenção
1. **Criar/Atualizar**: siga o template, cite fontes, mantenha `tokens_est`.
2. **Registrar**: atualize `last_updated` e logue no Break Room quando o contexto destravar trabalho.
3. **Auditar**: a cada sprint, revisar 10 arquivos (buscar `status: draft` para promover ou complementar).
4. **Automação (roadmap)**:
   - Script `scripts/cache-contexts.js` (a criar) para validar template e gerar índice JSON.
   - Workflow para sincronizar com agentes (Cursor/Windsurf) antes de cada sessão.

## ✅ Boas Práticas
- Prefira bullets e frases curtas; evite parágrafos longos.
- Inclua pelo menos um link interno e um externo quando possível.
- Atualize `status` sempre que o conteúdo sair de rascunho.
- Use o checklist final como “gate” antes de aplicar o contexto em uma entrega.

## ❓ FAQ Rápido
- **Por que tantos arquivos?** → Permite montar prompts cirúrgicos com combinações pequenas.
- **Posso mesclar assuntos?** → Só se forem inseparáveis. Caso contrário, divida.
- **Como versionar?** → Via Git; mantenha commits específicos por contexto.

---

<small>Alpha Clinic • Context Cache</small>
