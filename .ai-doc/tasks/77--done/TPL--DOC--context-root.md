---
title: Context Root Template
description: Modelo para READMEs de contextos raiz em docs/99--tmps/contexts
updated: 2026-01-02
status: done
---

# {{ title }}

> **Local padrão:** `docs/99--tmps/contexts/{{ slug }}/README.md`

- **Propósito**: {{ descreva quando este contexto deve ser carregado. }}
- **Público-alvo**: {{ agentes/áreas que usam }}
- **Última atualização**: {{ updated }}

## 1. 🧭 Visão Geral
Explique o cenário coberto, objetivos, problemas que resolve e o que este contexto **não** cobre.

## 2. 📥 Inputs & Pré-requisitos
- Links para tasks/actions que disparam este contexto.
- Documentos necessários (guides, specs, env vars, etc.).

## 3. 🗂️ Estrutura dos Subcontextos
| Contexto filho | Descrição | Quando usar |
| --- | --- | --- |
| `[child-a](./child-a/README.md)` | ... | ... |
| `[child-b](./child-b/README.md)` | ... | ... |

## 4. 🪜 Fluxo Recomendado
1. `Action` → `Context A`
2. `Context A` → `Subcontext B`
3. TODO: Adicionar mais exemplos de fluxos
4. TODO: Documentar casos de uso avançados
3. ...

## 5. 🔁 Actions Auxiliares
Liste arquivos `*.action.md` que “chamam” este contexto:

- `[bootstrap-plan.action.md](./bootstrap-plan.action.md)` – descreva o gatilho.
- ...

## 6. 🧰 Referências e Materiais
- `[doc extra](../references/foo.ref.md)` – resumo do conteúdo.
- ...

## 7. 📝 Notas / Logs
Use para registrar decisões temporárias, dúvidas ou TODOs.

> **Dicas**:
> - Utilize sempre `kebab-case` para diretórios/arquivos.
> - Atualize o campo `updated` ao editar.
> - Contextos raiz devem linkar **todos** os filhos para facilitar navegação.
