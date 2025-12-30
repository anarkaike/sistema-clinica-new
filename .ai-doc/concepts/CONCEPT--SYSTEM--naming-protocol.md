---
type: concept
---

# 🏷️ Concept: Protocolo de Nomenclatura Semântica (Dot-State)

> **ID**: `CONCEPT--SYSTEM--naming-protocol.md`
> **Propósito**: Definir a gramática dos nomes de arquivos para permitir leitura rápida de estado e contexto por Agentes de IA e Humanos.

---

## 1. A Gramática

O nome do arquivo é composto por **Segmentos Fortes** (Separados por `--`) e **Segmentos Fracos** (Separados por `.`).

```
[TYPE]--[CONTEXT]--[NAME].[metadata].[metadata].[ext]
```

### 1.1. Segmentos Fortes (Identidade)
Mudanças aqui quebram referências. Devem ser estáveis.

1.  **TYPE**: O que é este arquivo?
    *   `TASK`: Unidade de trabalho.
    *   `ACTION`: Fluxo executável ou Menu.
    *   `CONCEPT`: Definição teórica.
    *   `TPL`: Template/Modelo.
    *   `DOC`: Documentação geral.
    *   `LOG`: Registro de evento/memória.

2.  **CONTEXT**: A que domínio pertence?
    *   `SYSTEM`: Meta-documentação (sobre o próprio AI-OS).
    *   `BACKEND`: Laravel, PHP, API, DB.
    *   `FRONTEND`: Vue, CSS, Components.
    *   `ROOT`: Projeto como um todo.
    *   `USER`: Manuais para humanos.

3.  **NAME**: Identificador único (Slug).
    *   Use `kebab-case`.
    *   Ex: `auth-refactor`, `naming-protocol`, `generate-dashboard`.

### 1.2. Segmentos Fracos (Estado/Variante)
Mudanças aqui representam evolução de estado. O Agente deve ser capaz de lidar com a mudança de extensão.

1.  **STATUS** (Opcional, mas recomendado para Tasks):
    *   `.draft`: Rascunho, não pronto para execução.
    *   `.planned`: Aprovado, na fila.
    *   `.active`: Em execução AGORA (Sinalizador de prioridade).
    *   `.blocked`: Parado por dependência.
    *   `.review`: Aguardando validação.
    *   `.done`: Concluído (Arquivo morto/histórico).

2.  **VARIANT** (Opcional, para Templates/Actions):
    *   `.lite`: Versão simplificada.
    *   `.full`: Versão completa.
    *   `.pt-br`: Variação de idioma (se necessário).

---

## 2. Exemplos Práticos

### Cenário: Ciclo de vida de uma Task
1.  **Criação**: `TASK--BACKEND--optimize-query.draft.md`
2.  **Aprovação**: `TASK--BACKEND--optimize-query.planned.md`
3.  **Execução**: `TASK--BACKEND--optimize-query.active.md` (IA sabe que deve focar aqui).
4.  **Conclusão**: `TASK--BACKEND--optimize-query.done.md`

### Cenário: Action Spaces (Menus)
*   `ACTION--SPACE--root.md` (Menu Principal)
*   `ACTION--SPACE--dev-ops.md` (Sub-menu DevOps)

### Cenário: Templates com Herança
*   `TPL--GENERIC--base-structure.md` (Pai)
*   `TPL--TASK--feature.extends.base.md` (Filho explícito no nome)

---

## 3. Regras de Governança

1.  **Links Internos**: Ao linkar para um arquivo que muda de estado, prefira linkar para o **Diretório** ou usar uma busca fuzzy se suportado.
    *   *Ideal*: O sistema de Actions deve atualizar os links ou o Agente deve ser inteligente o suficiente para buscar `TASK--BACKEND--optimize-query.*`.
2.  **Duplicidade**: Nunca devem existir dois arquivos com o mesmo `TYPE--CONTEXT--NAME`, mesmo que os metadados sejam diferentes.


## 📜 Histórico de Alterações

| Data | Autor | Descrição |
| :--- | :--- | :--- |
| 2025-12-30 | AI System | Padronização automática de estrutura e metadados. |

