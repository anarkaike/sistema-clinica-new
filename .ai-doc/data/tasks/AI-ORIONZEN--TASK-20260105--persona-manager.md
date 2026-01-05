---
type: task
status: in_progress
priority: high
owner: AI-ORIONZEN (Junio Vitorino)
start_date: 2026-01-05
clickup_id: 868gxmmgp
clickup_url: https://app.clickup.com/t/868gxmmgp
---

# Automatizar Gerência de Personas Multi-Janela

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
- [ ] Teste multi-janela (simulação de colisão + reassignment) anexado como evidência.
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

## 🧾 Histórico
| Data | Autor | Alteração |
| --- | --- | --- |
| 2026-01-05 | AI-ORIONZEN | Task criada + script/persona-manager implementado. |
| 2026-01-05 | AI-ORIONZEN | Formatter atualizado e documentação do módulo ___identity revisada. |
