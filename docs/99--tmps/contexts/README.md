---
title: Context Library Guide
description: Padrões para organizar contextos reutilizáveis pelos agentes
updated: 2025-12-29
---

# 📚 Context Library (`docs/99--tmps/contexts`)

Esta pasta funciona como uma **biblioteca de contextos componentizados**. Cada contexto é um bloco reutilizável que pode ser referenciado por ações de IA para carregar rapidamente um cenário específico (ex.: onboarding de tarefas, alinhamento de identidade, relatórios). A estrutura segue os mesmos princípios de componentes front-end:

- **Contextos podem ser aninhados** (pais, filhos, netos, bisnetos, etc.).
- **Cada nó tem um README.md obrigatório** descrevendo objetivo, como usar e links para filhos/auxiliares.
- **Arquivos auxiliares** (ex.: `*.action.md`) descrevem “pontos de entrada” que chamam contextos na ordem correta.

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

## 🔗 Integração com `.ai-doc/actions`

- As actions atuais podem **referenciar contextos** citando caminhos absolutos:  
  `Use o contexto [Project Bootstrap](docs/99--tmps/contexts/project/bootstrap/README.md)`.
- Caso queira migrar actions para contexts, mantenha o nome do arquivo adicionando `-action.md`. Assim preservamos as referências existentes, mas adotamos a nova hierarquia.
- Sempre que um agente iniciar por uma action, ela deve listar explicitamente a sequência de contextos: `Action → Context A → Subcontext B → ...`.

## ✅ Próximos Passos

1. **Atualizar templates** em `docs/.ai-doc/ai-modules/___templates/assets/` com versões para Root Context, Subcontext e Action Helper.
2. **Inventariar** os contextos existentes em `ias/`, `project/`, `reports/`, `tasks/` para garantir que cada um segue este guia.
3. **Documentar** futuramente tipos especiais (checklists/playbooks) se surgirem.

> Qualquer novo contexto deve ser registrado aqui e citado pelas ações relevantes em `.ai-doc/actions` para manter consistência entre agentes.
