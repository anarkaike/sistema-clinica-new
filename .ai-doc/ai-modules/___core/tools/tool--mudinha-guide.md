---
type: action
title: Mudinha Guide — Clonar e Sanitizar a `.ai-doc`
description: Procedimento oficial para preparar, clonar e replantar o kernel sem carregar dívidas estruturais.
---

# 🌱 Mudinha Guide — Replicando a `.ai-doc`

> **Objetivo**: fornecer um passo a passo seguro para copiar o diretório `.ai-doc` para um novo projeto ou ambiente, garantindo que apenas instruções/templates necessários sejam levados, sem dados sensíveis ou tasks em andamento.

## 1. Pré-Clonagem (limpeza obrigatória)
1. **Travar WIP**
   - Confirme com o time que não há tasks em execução fora da fila `data/tasks/`.
2. **Limpar Tasks & Analysis**
   - Mova tasks concluídas para `data/tasks/archive/` ou ClickUp e delete o restante (`rm *.md`, mantendo apenas `README.md`).
   - Remova análises específicas de clientes em `data/analysis/` (preserve templates/README).
3. **Resetar Live-State**
   - Apague conteúdo de `data/live-state/` (`presence.json`, `windows/`).
   - Garanta que `data/identity/identities.json` mantenha apenas personas necessárias (ou crie placeholders).
4. **Limpar Reports/Caches**
   - Delete `data/reports/*` (lint, dashboards, autoevo) e `data/cache/*`.
   - Preserve somente guias/README.
5. **Verificar `.env` / credenciais**
   - Confirme que não há tokens em `data/mcp/`, `data/clickup/` etc.

> **Dica**: use `git status` para garantir que nenhum arquivo novo (sensível) será incluído.

## 2. Clonagem
1. Faça backup do diretório atual: `cp -R .ai-doc .ai-doc-backup-$(date +%Y%m%d)`.
2. Gere o pacote "mudinha" para o novo projeto: `cp -R .ai-doc ../novo-projeto/.ai-doc` (ou utilize zip/rsync conforme necessário).

## 3. Pós-Clonagem (no destino)
1. **Boot Básico**
   - `npm install` (se ainda não foi executado).
   - `node .ai-doc/kernel/boot.cjs` para recriar dados mínimos.
2. **Configurar Identidades**
   - Rodar `npm run ai:list-ids` e confirmar persona/dev com o usuário.
   - Atualizar `data/identity/identities.json` se necessário.
3. **Rodar Build & Health**
   - `node .ai-doc/kernel/build.cjs` para propagar regras às IDEs.
   - `npm run ai:health` para validar paths, lint e identidades.
4. **Regenerar Docs/Stacks (opcional)**
   - `node .ai-doc/kernel/scripts/docs/generate-docs.js` se o projeto usar `/docs` publicados.
5. **Registrar Handover**
   - Crie entrada no Coffee Break ou no `memory-log` informando que a mudinha foi plantada e listando comandos executados.

## 4. Checklist Rápido
- [ ] Tasks/analysis limpas
- [ ] Live-state resetado
- [ ] Reports/cache removidos
- [ ] Build + Health executados
- [ ] Identidades configuradas
- [ ] Registro no Coffee Break/memory-log

## 5. Scripts Úteis
| Comando | Descrição |
| --- | --- |
| `npm run ai:list-ids` | Confirma personas disponíveis antes de replantar. |
| `node .ai-doc/kernel/boot.cjs` | Recria arquivos mínimos no destino. |
| `node .ai-doc/kernel/build.cjs` | Recompila kernel + regras de IDE. |
| `npm run ai:health` | Valida paths, lint e identidades. |
| `node .ai-doc/kernel/scripts/docs/generate-docs.js` | Regenera `/docs` se necessário. |

> Sempre cite este guia quando for clonar ou resetar a `.ai-doc`. Manter o ritual garante clones “limpos” e previsíveis.
