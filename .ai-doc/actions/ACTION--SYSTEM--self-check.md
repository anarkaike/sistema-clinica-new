---
title: Playbook - Self Check Rápido
description: Checklist leve para validar contexto e prontidão antes de assumir uma task ou responder ao usuário.
---

# 🔍 Action: Self Check (Curto)
> **ID**: `ACTION--SYSTEM--self-check.md`  
> **Contexto**: Sempre que assumir a sessão, trocar de task ou sentir que o contexto pode estar desatualizado.  
> **Tipo**: `ACTION` (Sistema)

---

## 🎯 Objetivo
Confirmar rapidamente se identidade, tasks, planos e instruções estão sincronizados, evitando respostas fora de contexto.

---

## ⚙️ Pré-Requisitos
1. Acesso à pasta `.ai-doc/ids/` para ler/atualizar a identidade ativa.  
2. Visão dos diretórios `docs/10--tasks/` e `docs/80--analyses-wip/`.  
3. Ambiente com permissão de leitura nos arquivos de configuração das IDEs.

---

## ✅ Checklist Express
1. **Identidade**
   - Leia seu arquivo em `.ai-doc/ids/`.
   - Atualize campos “Daily” e “Task Atual” se estiverem defasados.
2. **Tasks**
   - Revisar `docs/10--tasks/33--in-dev/` e confirmar qual task está sob sua responsabilidade.
   - Se estiver livre, verifique tasks sem prefixo e confirme com o usuário antes de assumir.
3. **Plano/Análise**
   - Abrir o plano correspondente em `.ai-doc/analysis/`.
   - Garantir que o checklist ainda reflete os próximos passos (ajuste se necessário).
4. **Regras & Prompt**
   - Conferir timestamp de `.ai-doc/ai-instructions.md`.
   - Se estiver desatualizado, executar `node .ai-doc/scripts/update-ai-rules.js`.
5. **Comunicação**
   - Registrar no `docs/10--tasks/11--coffe-break/spaces/BREAK-ROOM.md` o status atual (opcional, mas recomendado para handoff).
6. **Pronto para agir?**
   - Se qualquer item acima não estiver alinhado, resolva antes de atender novas demandas ou peça instruções ao usuário.

---

## 🧪 Critérios de Conclusão
- Identidade atualizada e coerente.  
- Task/plano identificados e alinhados.  
- Regras sincronizadas (ou agendada ação para atualizar).  
- Registro de status preparado para handoff, se aplicável.

---

## 🔗 Referências
- `.ai-doc/ids/`  
- `docs/10--tasks/README.md`  
- `ACTION--QA--health-check.md`  
- `.ai-doc/scripts/update-ai-rules.js`

---

## 🔙 Navegação
- [🏠 Menu Principal](ACTION--SPACE--root.md)  
- [🧠 Espaço de Conhecimento](ACTION--SPACE--knowledge.md)
