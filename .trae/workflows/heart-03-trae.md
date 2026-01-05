---
description: 💓 Heart-03 · Sierra Heist (Trae + AI-SIERRA)
---

# Workflow — Heart-03 (Trae · AI-SIERRA)

> Mantém o coração “Sierra Heist” ativo nas manhãs úteis, focado em triagem de queue e ações estratégicas na IDE Trae.

## 1. Pré-condições
1. Rodar `npm run ai:list-ids` e confirmar que AI-SIERRA está disponível.
2. Coordenar com o requester (Junio Vitorino) para validar objetivos da janela.
3. Ler o manifesto (`.ai-doc/data/orchestration/manifesto.md`) para revisar cadências planejadas.

## 2. Boot da janela Trae
1. Executar:
   ```bash
   node .ai-doc/kernel/scripts/system/persona-manager.js --window trae-2 --persona AI-SIERRA --dev "Junio Vitorino"
   ```
2. Em caso de lock anterior:
   ```bash
   node .ai-doc/kernel/scripts/system/release-persona.js --window trae-2
   ```
   e repetir o passo anterior.
3. Registrar o painel de personas no greeting (seguir `/ai-greeting-no-context` se necessário).

## 3. Cadência matinal (dias úteis)
1. **Ritual inicial**:
   ```bash
   npm run ai:auto-ritual
   ```
2. **Timer de foco** (opcional, para queue triage):
   ```bash
   npm run ai:auto -- --scope="timer 25m"
   ```
3. Revisar queue (`.ai-doc/data/queue/inbox`) e mover itens processados para `archive/`.
4. Atualizar o dashboard gerado automaticamente (ver seções 4.2/4.1 do manifesto).

## 4. Telemetria & Storytelling
1. Garantir que o hook automático atualizou `.ai-doc/data/orchestration/dashboard.md`. Caso contrário, rodar:
   ```bash
   node .ai-doc/kernel/scripts/system/orchestration-dashboard-update.mjs --reason=manual
   ```
2. Anotar insights no template de storytelling diário (seção 5 do manifesto) e anexar na task ativa.
3. Logar eventos relevantes no `manager-log.md` (trocas, incidentes, retomadas).

## 5. Encerramento
1. Confirmar queue vazia ou registrar pendências restantes.
2. Executar:
   ```bash
   node .ai-doc/kernel/scripts/system/release-persona.js --window trae-2
   ```
3. Comentar na task “Orquestração de Corações” status do coração e próximos passos.

## 6. Recuperação de falhas
- **Lock preso**: rodar `npm run ai:validate-identities` e liberar a janela conflitante.
- **Auto-drive indisponível**: utilizar `ai:auto:service` ou timer manual até estabilizar.
- **Dashboard não atualiza**: verificar logs do hook no auto-mode; se falhar, executar o script manualmente e registrar no manager-log.
