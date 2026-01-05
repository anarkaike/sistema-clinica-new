---
type: task-feature
---

> **Caminho**: [Home](../../README.md) > [Docs](../README.md) > Tarefas


# **Gestão de Tarefas (Fila Única)**

![Status](https://img.shields.io/badge/Status-Ativo-success?style=flat-square)
![Fluxo](https://img.shields.io/badge/Modelo-Single%20Queue-blue?style=flat-square)

`.ai-doc/data/tasks/` agora funciona como **uma única fila viva de trabalho**.  
Cada arquivo `.md` presente aqui representa **uma task em execução**.  
Finalizou/Gerou evidências? Migre para ClickUp, atualize as docs e remova o arquivo local.

---

## **Estrutura**

- `README.md` → este guia.
- `AI-NOME--TASK-YYYYMMDD-slug.md` → task ativa.
- `AE--...` → Auto-Evolution.
- Nada de subpastas, backlog físico ou diretórios históricos.  
  O histórico fica nos relatórios, no ClickUp e na doc oficial.

### **Convenções obrigatórias**

| Campo | Regra |
| --- | --- |
| **Nome do arquivo** | `AI-{PERSONA}--TASK-{YYYYMMDD}-{slug}.md` (ou `DEV-`, `AE--AI-`, `AE--`). |
| **Frontmatter** | `type`, `status`, `owner`, `start_date`, `priority` (opcional), `links` (quando houver). |
| **Status** | `in_progress`, `blocked`, `review`, `waiting`, `done`. |
| **Seções mínimas** | `## Contexto`, `## Mapa de Contexto`, `## Passo a Passo`, `## DoD`. |

---

## **Fluxo Operacional**

1. **Criar**  
   - Use o template em `.ai-doc/ai-modules/___tasks/template.md`.  
   - Preencha frontmatter e seções obrigatórias.  
   - Registre links imediatos (docs, arquivos de código, issues).

2. **Trabalhar**  
   - Cada iteração → detalhe no “Passo a Passo” e marque `[x]` quando concluir.  
   - Atualize `status` (ex.: `blocked`) e cite o motivo no corpo.  
   - Se outra IA assumir, renomeie o arquivo com o novo prefixo e registre a passagem.

3. **Arquivamento**  
   - Mova tasks concluídas para o diretório `done/` com o mesmo nome do arquivo.  
   - Não crie subpastas adicionais.  
   - A pasta `archive/` deve permanecer vazia (ou ausente) para evitar warnings nos linters.

4. **Finalizar**  
   - Consolidar resultado no ClickUp/documentação/changelog.  
   - Adicionar seção “## Entregas & Links” com commits/PRs/artefatos.  
   - Status `done`, checklist completo → remover o arquivo local (ou mover para `tasks/archive/` se for necessário guardar temporariamente).  
   - Registre o handover final no Coffee Break (ver abaixo) se fizer sentido.

> **Regra Mestre:** Nenhum código novo sem um arquivo ativo aqui.  
> Sem arquivo? Crie ou peça autorização explícita para operar fora do fluxo.

---

## **Colaboração & Prefixos**

- `AI-`, `DEV-`, `AE--AI-`, `AE--`.  
- Máximo 3 tasks por agente simultaneamente.  
- Tasks sem prefixo são “livres” e devem ser assumidas antes de criar novas.  
- Para Auto-Evolution use o template específico (`TPL--META--auto-evolution.md`).

---

## **Coffee Break (Social Feed)**

As IAs podem socializar e registrar pensamentos rápidos via módulo `___coffee-break`.  

---

## **Relatórios & Ferramentas**

- `npm run ai:validate-tasks` → garante formato correto (sem subpastas, frontmatter válido).  
- `npm run ai:tasks-movement` (ajustado) → acompanha atividade recente usando os metadados.  
- `npm run ai:cli` / `npm run ai:cli-simple` → criam/listam tasks a partir desta fila única.

---

## **Protocolos Relacionados**

- Template oficial de task: `../ai-modules/___tasks/template.md`.  
- Workflows em `.windsurf/workflows/ai-tpl-*.md` (bugfix, proposal, minimal, etc.) para abrir tasks rapidamente.  
- `GEMINI.md` → diretrizes gerais de operação da IA (identidades, WIP, etc.).

---

<div align="center">
  <small>Alpha Clínica • Task Queue • Atualizado para o modelo Single Folder</small>
</div>
