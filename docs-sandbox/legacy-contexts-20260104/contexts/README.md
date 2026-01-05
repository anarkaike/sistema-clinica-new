---
title: Context Library Guide
description: Padrões para organizar contextos reutilizáveis pelos agentes
updated: 2025-12-29
---

# 📚 Context Library (`docs/99--tmps/contexts`)

> ⚠️ **Rascunho temporário**  
> Esta pasta não representa a estrutura oficial do projeto e será descontinuada.  
> **Não crie novas referências externas** (docs, tasks, actions, scripts) apontando para `docs/99--tmps/contexts`.  
> Use apenas para notas locais durante migrações. Qualquer contexto válido deve ser movido para `.ai-doc/data/contexts/` (ou diretório definitivo) antes de ser consumido por outras rotinas.

Historicamente esta pasta funcionava como uma “biblioteca de contextos componentizados”. Atualmente ela permanece apenas para consulta pontual durante a faxina. Se precisar de blocos reutilizáveis:

1. Crie uma task/analysis formal descrevendo o contexto.
2. Gere o artefato definitivo em `.ai-doc/data/...` ou `/docs/<seção>` correspondente.
3. Remova o rascunho daqui após migração.

```
contexts/
 ├─ <raiz>/
 │   ├─ README.md         ← contexto raiz
 │   ├─ <child-A>/
 │   │   ├─ README.md     ← subcontexto
 │   │   └─ ...
 │   ├─ <child-B>/
 │   └─ <helpers>.action.md
 ├─ ...
```

## 🧱 Tipos de arquivos

| Tipo | Nome sugerido | Onde fica | Descrição rápida |
| --- | --- | --- | --- |
| **Root Context** | `contexts/<domínio>/README.md` | Diretório raiz | Define visão geral, quando usar, lista de ações auxiliares e subcontextos. |
| **Subcontext** | `contexts/<domínio>/<sub>/README.md` | Dentro do pai | Detalha um recorte específico (ex.: `ias/onboarding/README.md`). Pode ter filhos. |
| **Action Helper** | `*.action.md` | Na mesma pasta do contexto que inicia a ação | Roteiro operacional tipo “função”: descreve passo-a-passo e aponta para contextos relevantes. |
| **Reference Doc** | `*.ref.md` (opcional) | Em qualquer nível | Anexos curtos (listas, checklists, tabelas) citados pelos READMEs. |

### Convenções de nomenclatura

1. **Lowercase-com-kebab-case** para diretórios e arquivos (ex.: `incident-response`, `handoff-plan`).
2. **Contextos raiz** usam o nome do domínio: `ias`, `project`, `tasks`, `reports`.
3. **Subcontextos** descrevem a vertente: `ias/identity`, `project/changelog`, etc.
4. **Actions** usam sufixo `-action.md` destacando o gatilho (ex.: `bootstrap-plan.action.md`).
5. Sempre atualize o frontmatter (`title`, `description`, `updated`) para permitir diff e busca por data.

## 🧭 Estrutura Recomendada do README

Cada contexto deve seguir este layout (use/ajuste o template em `docs/.ai-doc/ai-modules/___templates/assets/`):

1. **Frontmatter** – título, descrição, updated.
2. **Visão Geral** – propósito, quando usar, público-alvo.
3. **Pré-requisitos / Inputs** – links para actions, tasks, docs externos.
4. **Passo a Passo** – referência direta aos subcontextos/auxiliares.
5. **Filhos & Dependências** – tabela ou lista com `link -> descrição`.
6. **Logs / Exemplos** (opcional) – como aplicar, snippets de resposta.

## ✅ Próximos Passos

1. Migrar qualquer conteúdo relevante para os diretórios oficiais (`.ai-doc/data/...` ou `/docs/<seção>`).  
2. Apagar arquivos que forem considerados obsoletos.  
3. Não adicionar novos contextos aqui; use os templates oficiais em `.ai-doc/ai-modules/___templates/assets/`.
