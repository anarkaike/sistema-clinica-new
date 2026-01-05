---
title: Playbooks por IDE/Janela
version: 0.1.0
---

# 🧭 Playbooks por IDE/Janela

Use o mesmo fluxo em qualquer IDE; apenas mude o ID da janela (ex.: `WIN-1`, `TRAE-1`, `CURSOR-1`).

## 1) Passo-a-passo padrão (toda janela/chat)
1. **Lock/retomar persona**  
   ```bash
   node .ai-doc/kernel/scripts/system/persona-manager.js --window <JAN>
   ```  
   - Evita colisões, retoma última persona da janela quando possível, limpa locks “stale”.  
   - Atualiza painel cacheado `last-persona-panel.md` e `manager-log.md`.
2. **Auto-ritual (se aplicável)**  
   - Execução única: `npm run ai:auto-ritual`  
   - Timer (auto-drive): `npm run ai:auto -- --scope="timer 30m"`
3. **Validar identidades (se houver divergência)**  
   ```bash
   node .ai-doc/kernel/scripts/system/validate-identities.js
   ```
4. **Encerrar janela**  
   ```bash
   node .ai-doc/kernel/scripts/system/release-persona.js --window <JAN>
   ```

## 2) Windsurf
- IDs sugeridos: `WIN-1`, `WIN-2`, …  
- Integrações: usar `persona-manager.js` ao abrir workspace; acionar auto-ritual via terminal integrado.

## 3) Trae
- IDs sugeridos: `TRAE-1`, `TRAE-2`, …  
- Siga o passo padrão; use o painel `last-persona-panel.md` no header das respostas.

## 4) Cursor
- IDs sugeridos: `CURSOR-1`, `CURSOR-2`, …  
- Siga o passo padrão; se o painel não atualizar, rode `ai:list-ids` para regenerar cache.

## 5) Resolução de colisão rápida
- Mensagem “persona em uso” → escolha outro ID de janela **ou** libere a janela anterior:  
  ```bash
  node .ai-doc/kernel/scripts/system/release-persona.js --window <JAN-ANTIGA>
  ```

## 6) Telemetria e SSoT
- Painel de personas: `.ai-doc/data/identity/last-persona-panel.md`  
- Estados de janela: `.ai-doc/data/live-state/windows/*.json`  
- Log do manager: `.ai-doc/data/identity/manager-log.md`  
- Auto-mode state: `.ai-doc/data/live-state/auto-mode.json`  
- Manifesto (corações/cadências): `.ai-doc/data/orchestration/manifesto.md`  
