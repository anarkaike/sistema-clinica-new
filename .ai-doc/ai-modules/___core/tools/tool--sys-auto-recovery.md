---
type: action
---

# 🧷 Action: Auto Recovery (Identidades + Formatter + Dashboard)

> **ID**: `tool--sys-auto-recovery.md`  
> **Objetivo**: Automatizar a correção de locks inconsistentes entre `identities.json` e `live-state/windows`, validar o formatter e atualizar telemetria em um único comando.  
> **Quando usar**: Sempre que `npm run ai:health` acusar divergências de identidade ou quando o formatter não refletir os blocos obrigatórios das respostas.

---

## ⚙️ Script Oficial

```bash
npm run ai:auto-recovery
```

Este comando executa:
1. **Detecção** – lê `identities.json` + `live-state/windows/*.json` e identifica locks órfãos/mismatches.  
2. **Correção** – chama `release-persona.js` para liberar janelas/personas inconsistentes.  
3. **Validação** – roda `npm run ai:validate-identities` e `responses/format.cjs --template default --dry-run`.  
4. **Telemetria** – dispara `orchestration-dashboard-update.mjs` para atualizar `dashboard.md` + journal/telemetry.

---

## 📋 Protocolo Manual (Fallback / Debug)

1. `npm run ai:validate-identities` → listar discrepâncias.  
2. Para cada janela/persona listada, rodar `node .ai-doc/kernel/scripts/system/release-persona.js --window <ID>` (ou `--persona`).  
3. `node .ai-doc/kernel/scripts/responses/format.cjs --template default --dry-run`  
4. `node .ai-doc/kernel/scripts/system/orchestration-dashboard-update.mjs --reason=manual-recovery`

> O script `ai:auto-recovery` encapsula exatamente os passos acima; o fallback serve apenas se precisar investigar cada etapa isoladamente.

---

## ✅ DoD
- `npm run ai:auto-recovery` executado com exit code 0.  
- `ai:validate-identities` sem alertas na saída final.  
- Formatter dry-run concluído, exibindo o router (`> [router] Template…`).  
- `dashboard.md` e última entrada de `journal/telemetry-*.md` com timestamp atualizado.  
- Evidências registradas na task corrente (quando aplicável).

---

## 📜 Histórico

| Data | Autor | Descrição |
| :--- | :--- | :--- |
| 2026-01-06 | AI-ORIONZEN | Criação do protocolo auto-recovery e mapeamento no módulo ___core. |
