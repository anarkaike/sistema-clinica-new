---
type: task
status: done
priority: high
owner: AI-ORIONZEN (Junio Vitorino)
start_date: 2026-01-05
clickup_id: 868gxmmgp
clickup_url: https://app.clickup.com/t/868gxmmgp
---

# Automatizar Gerência de Personas Multi-Janela


## 📝 Contexto

Adicionado automaticamente para padronização.


> **Criado em**: 2026-01-05 | **Solicitante**: Junio Vitorino  
> **Resumo**: Garantir que cada janela/chat receba uma persona exclusiva, recupere a última sessão ao reabrir, evite colisões e mantenha o painel “Conselho de Personas” disponível mesmo quando `ai:list-ids` não puder ser executado na hora.

## 🎯 Objetivo
- Centralizar a lógica de atribuição/liberação de personas em um único script (`persona-manager.js`).
- Sincronizar identities, estados de janela e painel de personas automaticamente.
- Alimentar o formatter para que o bloco “Conselho de Personas” apareça sempre, sem passos manuais.

## 🛠 Plano de Implementação
1. **Gerente de Personas** – criar `persona-manager.js` (limpeza de locks, retomada por janela, cache do painel, logging).
2. **Formatter/Templates** – consumir `.ai-doc/data/identity/last-persona-panel.md` com fallback amigável.
3. **Documentação** – atualizar módulo ___identity + workflows explicando o fluxo automático/fallback.
4. **Evidências** – registrar execuções (multi-janela, painel cacheado) e comentar no ClickUp.

## ✅ Checklist
- [x] Script `persona-manager.js` criado com seleção por janela, limpeza de locks e logging.
- [x] Cache automático do painel “Conselho de Personas” em `.ai-doc/data/identity/last-persona-panel.md`.
- [x] Formatter (`responses/format.cjs`) lendo o painel cacheado e mostrando aviso quando indisponível.
- [x] Módulo ___identity documentado com fluxo automático/fallback.
- [x] Teste multi-janela (simulação de colisão + reassignment) anexado como evidência.
- [ ] Task/ClickUp comentados com logs finais e próximos passos.

## 📑 Evidências Recentes
- 2026-01-05 21:58 UTC — `node .ai-doc/kernel/scripts/system/persona-manager.js --window CLI-DEMO`
  ```
  ✅ Persona AI-RICK vinculada à janela CLI-DEMO (modo auto). Sessão: AI-RICK-CLI-DEMO-1767650284472
  🧠 Painel de personas atualizado com sucesso.
  ```
- Painel cacheado: `.ai-doc/data/identity/last-persona-panel.md` (trecho atual)
  ```
  --- 
  generated_at: 2026-01-05T21:58:04.477Z
  window_id: CLI-DEMO
  persona: AI-RICK
  ---
  🧠 Conselho de Personas:
  - AI-RICK · Status: 🟡 Reservada
  - AI-JAY · Status: 🟢 Em sessão
  - AI-STRANGE · Status: ⚪ Disponível
  - AI-SIERRA · Status: ⚪ Disponível
  - AI-WEDNESDAY · Status: ⚪ Disponível
  ```
- Formatter atualizado: `.ai-doc/kernel/scripts/responses/format.cjs` agora injeta `PERSONA_PANEL` lendo o arquivo cacheado.
- Documentação: `.ai-doc/ai-modules/___identity/instruction.md` descreve o fluxo automático/multi-janela.

### 2026-01-06 18:40 BRT — Simulação multi-janela + reassignment
- `node .ai-doc/kernel/scripts/system/persona-manager.js --window JANELA-2 --dev "Junio Vitorino" --skipPanel true`
  - ✅ Output: `Persona AI-STRANGE vinculada à janela JANELA-2 (modo keep). Sessão: AI-STRANGE-JANELA-2-1767652361946`
- `node .ai-doc/kernel/scripts/system/persona-manager.js --window winds-1 --persona AI-STRANGE --dev "Junio Vitorino" --skipPanel true`
  - ✅ Output: `Persona AI-JAY vinculada à janela winds-1 (modo auto). Sessão: AI-JAY-winds-1-1767724853675`
- Resultado esperado:
  - Tentativa de forçar AI-STRANGE em outra janela manteve o lock atual (logs lineares no `manager-log.md`).
  - O manager redirecionou winds-1 para AI-JAY automaticamente, confirmando prevenção de colisão.
  - Novas entradas registradas em `.ai-doc/data/identity/manager-log.md` (timestamps `2026-01-06T18:40:38.613Z` e `2026-01-06T18:40:53.674Z`).

## 🧾 Histórico
| Data | Autor | Alteração |
| --- | --- | --- |
| 2026-01-05 | AI-ORIONZEN | Task criada + script/persona-manager implementado. |
| 2026-01-05 | AI-ORIONZEN | Formatter atualizado e documentação do módulo ___identity revisada. |
