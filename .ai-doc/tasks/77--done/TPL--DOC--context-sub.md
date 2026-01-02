---
title: Context Sub Template
description: Modelo para subcontextos em docs/99--tmps/contexts
updated: 2026-01-02
status: done
---

# {{ title }}

> **Local padrão:** `docs/99--tmps/contexts/{{ parent }}/{{ slug }}/README.md`

- **Pai:** `[{{ parent-title }}](../README.md)`
- **Quando usar:** {{ descreva o gatilho }}
- **Última atualização:** {{ updated }}

## 1. 🧭 Objetivo
Explique o recorte específico deste subcontexto. O que ele adiciona em relação ao pai? Quais problemas resolve?

## 2. 📥 Inputs obrigatórios
- Documentos/ações que devem ser carregadas antes de usar este subcontexto.

## 3. 🧩 Dependências & Filhos
| Tipo | Link | Motivo |
| --- | --- | --- |
| Pai | `[{{ parent-title }}](../README.md)` | |
| Filho | `[child-x](./child-x/README.md)` | ... |
| Auxiliar | `[foo.action.md](./foo.action.md)` | ... |

## 4. 🪜 Passos Recomendados
1. ...
2. ...
3. TODO: Adicionar exemplos práticos
4. TODO: Documentar edge cases

## 5. 🧰 Materiais Complementares
- `[checklist.ref.md](../references/checklist.ref.md)` – descreva.

## 6. 📝 Notas & TODOs
Anote insights temporários, dúvidas ou ajustes necessários.

> **Dicas**:
> - Subcontextos devem sempre linkar para o pai e vice-versa.
> - Nomeie diretórios/arquivos em `kebab-case`.
> - Atualize o `updated` quando alterar qualquer seção.
