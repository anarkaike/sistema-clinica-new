---
type: action
title: Reset Kernel — Replantar a `.ai-doc`
description: Ritual guiado para limpar tasks, caches e credenciais quando a `.ai-doc` for copiada para um novo projeto.
---

# ♻️ Reset Kernel — Fluxo de Replantio

> **Objetivo**: limpar o estado vivo do kernel (tasks, análises, live-state, credenciais e caches) para recomeçar o trabalho em um novo projeto, mantendo apenas instruções, templates e guias.

## 🧪 Quando usar?
1. Após copiar a pasta `.ai-doc/` para outro repositório/projeto.
2. Antes de compartilhar o kernel com terceiros (garante que não exista dado sensível).
3. Sempre que precisar “zerar” o estado de operação (tasks paradas, live-state quebrado, queue cheia, etc.).

## 🚀 Como executar?
```bash
node .ai-doc/kernel/scripts/system/reset-kernel.js
```

### Opções
| Flag | Descrição |
| --- | --- |
| `--force` / `-f` / `--yes` | Pula a confirmação interativa (útil para automação). |
| `--no-boot` | Não roda `node .ai-doc/kernel/boot.cjs` após o reset. |
| `--no-build` | Não recompila o kernel após o reset. |

> **Dica**: use `--force --no-build` quando estiver preparando vários clones em sequência e quiser rodar o build apenas uma vez no destino final.

## 🧹 O que é limpo/recriado?
1. **Tasks (`data/tasks/`)** — remove tudo exceto `README.md`; limpa `done/`.
2. **Analysis (`data/analysis/`)** — limpa findings/insights e recria `active-state.json` com placeholder.
3. **Live-State (`data/live-state/`)** — limpa `presence.json` e janelas.
4. **Reports/Cache (`data/reports`, `data/cache`)** — removidos por completo.
5. **Credenciais (`data/mcp`, `data/clickup`)** — esvaziadas.
6. **Queue** — limpa inbox/playlist para evitar tasks órfãs.
7. **Identities** — zera `identities.json`.
8. **Memória base** — recria `project-state.json` e `memory-log.md` com placeholders seguros.
9. **Boot & Build** — executa automaticamente (a menos que use `--no-boot`/`--no-build`).

## ✅ Checklist pós-reset
- [ ] Atualizar `data/memory/tech-stack.md` com a stack do novo projeto.
- [ ] Configurar identidades/perfiles reais em `data/identity/identities.json`.
- [ ] Rodar `npm run ai:health` (ou equivalente) para validar o kernel replantado.
- [ ] Registrar o handover no `memory-log.md` ou coffee break, se necessário.

## 🔗 Referências
- Script: `.ai-doc/kernel/scripts/system/reset-kernel.js`
- Guia original de clonagem: `tool--mudinha-guide.md`

> Sempre cite este tool quando o usuário pedir para “limpar”, “resetar” ou “replantar” a `.ai-doc`. Mantém o processo auditável e evita carregar dívidas para o novo ambiente.
