---
title: Playbook - Diagnóstico de Saúde IA
description: Checklist completo para garantir que regras, documentação e automações estão sincronizadas antes de grandes entregas.
---

# 🩺 Action: Diagnóstico de Saúde (Health Check)
> **ID**: `ACTION--QA--health-check.md`  
> **Contexto**: Antes de uma entrega crítica, ou quando notar divergências entre código e documentação.  
> **Tipo**: `ACTION` (Qualidade)

---

## 🎯 Objetivo
Executar um ciclo completo de validação (docs → dashboards → regras → workflows) para assegurar que o ecossistema IA-first está coerente e pronto para execução.

---

## ⚙️ Pré-Requisitos
1. Task ativa registrada em `docs/10--tasks/33--in-dev/`.  
2. Planos/análises atualizados em `.ai-doc/analysis/`.  
3. Ambiente com Node.js disponível para rodar os scripts.

---

## ✅ Checklist Passo a Passo
1. **Status Geral**
   - Ler `docs/10--tasks/11--coffe-break/spaces/BREAK-ROOM.md` para alertas.
   - Revisar `docs/80--analyses-wip/RELATORIO-PADROES-E-LACUNAS.md`.
2. **Lint da Documentação**
   - Rodar `node .ai-doc/scripts/docs/lint-docs.js`.
   - Corrigir cada arquivo apontado usando o template adequado.
3. **Fix Warnings (opcional, se houver issues)**
   - Executar `node .ai-doc/scripts/docs/fix-docs-warnings.js`.
4. **Dashboard & Métricas**
   - Rodar `node .ai-doc/scripts/reports/generate-dashboard.js`.
   - Publicar resumo (print/log) na task ativa ou no Break Room.
5. **Sincronizar Instruções nas IDEs**
   - Executar `node .ai-doc/scripts/update-ai-rules.js`.
   - Confirmar que `.windsurfrules`, `.cursor/rules/...`, `.trae/...`, `.github/...` foram atualizados.
6. **Workflows Windsurf**
   - Conferir `.windsurf/workflows/` para garantir que os arquivos foram regenerados.
7. **Auto-Correção (apenas se persistirem alertas)**
   - Seguir `ACTION--SYSTEM--self-correction.md`.
8. **Registrar Resultado**
   - Anotar no Break Room ou na task os passos rodados, links gerados e pendências encontradas.

---

## 🧪 Critérios de Saída
- Nenhum erro pendente no lint.  
- Dashboard atualizado em `docs/index.html`.  
- Arquivos de regras das IDEs sincronizados (timestamp recente).  
- Checklist documentado na task ou Break Room.

---

## 🔗 Referências
- `.ai-doc/scripts/docs/lint-docs.js`  
- `.ai-doc/scripts/docs/fix-docs-warnings.js`  
- `.ai-doc/scripts/reports/generate-dashboard.js`  
- `.ai-doc/scripts/update-ai-rules.js`  
- `ACTION--SYSTEM--self-correction.md`

---

## 🔙 Navegação
- [🏠 Menu Principal](ACTION--SPACE--root.md)  
- [🧪 Espaço de Qualidade](ACTION--SPACE--quality.md)
