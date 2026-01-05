---
description: 💓 Heart-04 · Wednesday Echo (Cursor + AI-WEDNESDAY)
---

# Workflow — Heart-04 (Cursor · AI-WEDNESDAY)

> Objetivo: manter o coração “Wednesday Echo” ativo no final da tarde em ambientes Cursor, garantindo retomadas rápidas para investigações ou suporte reativo.

## 1. Pré-condições
1. Rodar `npm run ai:list-ids` e confirmar disponibilidade da persona AI-WEDNESDAY.
2. Validar com o requester o dev responsável (Junio Vitorino por padrão).
3. Abrir este workflow e revisar o manifesto para checar cadências/gatilhos do Heart-04.

## 2. Boot da janela (Cursor)
1. Executar:
   ```bash
   node .ai-doc/kernel/scripts/system/persona-manager.js --window cursor-2 --persona AI-WEDNESDAY --dev "Junio Vitorino"
   ```
2. Se detectar lock anterior na mesma janela:
   ```bash
   node .ai-doc/kernel/scripts/system/release-persona.js --window cursor-2
   ```
   e repetir o passo 1.
3. Copiar o painel de personas para o greeting (seguir `/ai-greeting-no-context` se a janela iniciou sem contexto).

## 3. Cadência (fim de tarde)
1. **Auto-ritual rápido**:
   ```bash
   npm run ai:auto-ritual
   ```
2. **Timer sob demanda** (quando houver pendências específicas):
   ```bash
   npm run ai:auto -- --scope="timer 20m"
   ```
3. Registrar pulso no dashboard indicando horário e status do heart.
4. Em caso de incidentes, consultar `scheduler.js`/`self-audit` antes de encerrar.

## 4. Telemetria & Storytelling
1. Atualizar `.ai-doc/data/orchestration/dashboard.md` (linha do Heart-04) com horário do último pulso e observações.
2. Registrar qualquer troca/liberação em `.ai-doc/data/identity/manager-log.md`.
3. Quando houver insights, adicionar nota na task em andamento usando o template de storytelling diário.

## 5. Encerramento
1. Verificar se não há `ai:auto` em execução.
2. Executar:
   ```bash
   node .ai-doc/kernel/scripts/system/release-persona.js --window cursor-2
   ```
3. Anotar na task principal (AI-ORIONZEN...) o resumo do ciclo e pendências.

## 6. Falhas frequentes
- **Persona presa**: usar `validate-identities.js` e liberar a janela conflitante antes de reatribuir.
- **Auto-drive indisponível**: confirmar se `auto-mode.cjs` está acessível; se falhar, registrar alerta no dashboard e seguir manualmente.
- **Dashboard desatualizado**: aplicar o fallback manual descrito no manifesto (editar o arquivo e registrar timestamp).
