---
description: 💓 Heart-02 · Upside Down (Trae + AI-STRANGE)
---

# Workflow — Heart-02 (Trae · AI-STRANGE)

> Objetivo: operar o coração “Upside Down” na janela Trae (cursor/IDE secundário), mantendo cadência diária no período da tarde.

## 1. Pré-condições
1. Validar com `npm run ai:list-ids` se AI-STRANGE está livre.
2. Confirmar com o requester qual dev está operando (default Junio Vitorino).
3. Abrir esta workflow e o manifesto para relembrar cadências/gatilhos.

## 2. Boot da Janela (Trae)
1. Executar:
   ```bash
   node .ai-doc/kernel/scripts/system/persona-manager.js --window trae-1 --persona AI-STRANGE --dev "Junio Vitorino"
   ```
2. Em caso de conflito, rodar:
   ```bash
   node .ai-doc/kernel/scripts/system/release-persona.js --window trae-1
   ```
   e repetir o passo anterior.
3. Reproduzir o painel de personas no greeting interno (seguir protocolo `ai-greeting-no-context` se aplicável).

## 3. Cadência Vespertina
1. **Auto-ritual** (ao iniciar e finalizar a janela):
   ```bash
   npm run ai:auto-ritual
   ```
2. **Validação de locks** (antes de encerrar):
   ```bash
   node .ai-doc/kernel/scripts/system/validate-identities.js
   ```
3. **Timer curto** (opcional para investigações):
   ```bash
   npm run ai:auto -- --scope="timer 15m"
   ```
4. Registrar telemetria no `dashboard.md` (Heart-02) com horário e status.

## 4. Telemetria & Storytelling
1. Atualizar `.ai-doc/data/orchestration/dashboard.md` com o novo pulso.
2. Registrar notes relevantes no `manager-log.md` (trocas, incidentes).
3. Se houve alerta/self-audit, descreva rapidamente na task em progresso.

## 5. Encerramento
1. Certificar-se de que todos os comandos terminaram.
2. Rodar:
   ```bash
   node .ai-doc/kernel/scripts/system/release-persona.js --window trae-1
   ```
3. Adicionar comentário na task indicando status do heart e próximos passos.

## 6. Tratamento de Falhas
- **Lock persistente**: usar `validate-identities` e, se necessário, liberar a janela conflitante.
- **Auto-mode indisponível**: usar `ai:auto -- --scope="timer 15m"` após confirmar que o script `.cjs` está funcional.
- **Telemetria desatualizada**: caso não haja tempo para atualizar manualmente, anotar pendência na task com horário previsto de regularização.
