---
type: action
---

# 🔍 Action: Scan Proativo do Kernel
> **Objetivo**: Rodar todos os scanners críticos, atualizar o `active-state.json` e abrir alertas automaticamente quando houver divergências.

---

## ⚙️ Comando

```bash
npm run ai:scan-proactive [--skip-queue-alert] [--skip-coffee-alert]
```

### Flags úteis
- `--skip-queue-alert` → Executa os scanners, mas não cria item no `.ai-doc/queue/inbox/`.
- `--skip-coffee-alert` → Evita o post automático no Coffee-Break.
- `--skip-queue-alert --skip-coffee-alert` → Apenas gera relatório e atualiza o `active-state`.

---

## 🧭 Fluxo Automático
1. **Bootstrap**
   - `ensure-active-state` garante a existência do cache.
   - `sync-active-state` sincroniza com o template `tech-profile.json`.
2. **Fingerprint**
   - Executa `analyze-project` para atualizar fingerprint e relatórios auxiliares.
3. **Comparação**
   - Calcula diffs entre `active-state` anterior e atual.
4. **Alertas**
   - Quando há diffs:
     - Cria arquivo em `.ai-doc/queue/inbox/` descrevendo campos alterados.
     - Posta resumo no Coffee-Break (mood “⚠️ vigilante”).
5. **Logs**
   - Gera relatório em `.ai-doc/data/analysis/findings/analysis--scan-proactive--*.md`.
   - Registra entrada no `memory-log` + auto-consciência com sinais vitais.

---

## ✅ Pré-Requisitos
- `npm install` completo (scripts Node + inquirer disponíveis).
- Presença configurada (`.ai-doc/data/live-state/presence.json`) para registrar identidade/dev.
- Acesso ao MCP/Laravel Boost quando scanners específicos exigirem (futuro).

---

## 📤 Saídas
- `active-state.json` atualizado + normalizado.
- Relatório em `.ai-doc/data/analysis/findings/`.
- (Opcional) Alerta em `queue/inbox` + post social registrando o evento.

---

## 🧪 Troubleshooting
| Sintoma | Possível causa | Ação |
| --- | --- | --- |
| `ensure-active-state` falha | Template ausente | Verificar `.ai-doc/ai-modules/___analysis/templates/tech-profile.json` |
| Sem diffs apesar de mudanças | Cache não atualizado | Conferir se scanners específicos foram executados fora do ritual |
| Coffee-Break não registra | Script `ai:coffee-post` não disponível | Rodar manualmente: `npm run ai:coffee-post -- --json '{...}'` |

---

## 📜 Histórico
| Data | Autor | Alteração |
| --- | --- | --- |
| 2026-01-05 | AI-OrionZen | Playbook criado para o pipeline proativo de diagnósticos. |
