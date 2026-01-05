# 🧪 Action Space: Qualidade & Manutenção
> **ID**: `tool--space-quality.md`
> **Contexto**: Ferramentas para garantir a integridade, padronização e saúde do projeto.
> **Tipo**: `SPACE` (Sub-Menu)

---

## ⚡ Ações de Qualidade (QA Actions)

> Objetivo: manter o ecossistema IA-first íntegro. Sempre que detectar divergências entre código e documentação, passe por este hub antes de alterar qualquer arquivo.

### 🧹 Linting & Validação
*   **Validar Documentação**: `../___analysis/tools/tool--qa-lint.md`
    *   *Uso*: Verifica se os arquivos MD seguem os templates e regras.
    *   *Comando*: `node .ai-doc/ai-modules/___analysis/scripts/docs/lint-docs.js`

### 📊 Relatórios & Métricas
*   **Gerar Dashboard do Projeto**: `../___reports/tools/tool--dashboard.md`
    *   *Uso*: Cria visão geral de tasks e evolução de qualidade.
    *   *Comando*: `node .ai-doc/ai-modules/___reports/scripts/generate-dashboard.js`
*   **Ritual Automático (Queue → Dashboard → Lint → Presence)**: `../___queue/instruction.md#⚙️-ritual-automático`
    *   *Uso*: Rodar `npm run ai:auto-ritual` para inspecionar/processar a queue, atualizar dashboard, publicar lint e sincronizar presença em uma única execução.
    *   *Telemetria*: Replique o bloco `⚙️ **Execuções Automáticas**` na resposta e verifique `.ai-doc/data/memory/memory-log.md`.

### 🩺 Playbooks & Correções
*   **Diagnóstico de Saúde**: `../___analysis/tools/tool--qa-health-check.md`
    *   *Uso*: Rodar checklist completo (lint → dashboards → cofres) antes de grandes entregas.
*   **Fix Warnings**: `../___analysis/tools/tool--qa-fix-warnings.md`
    *   *Uso*: Aplicar patches sugeridos pelos scripts de QA.

---

## 🧭 Checklist Operacional
1. **Conferir estado atual**
   - Leia `../___coffee-break/instruction.md` e consulte `.ai-doc/data/coffee-break/last-post.json` para capturar alertas/handover social.
   - Consulte `.ai-doc/data/analysis/findings/` para histórico recente.
2. **Executar lint**
   - `node .ai-doc/ai-modules/___analysis/scripts/docs/lint-docs.js`
   - Corrija arquivos reportados usando os templates correspondentes.
3. **Gerar dashboard**
   - `node .ai-doc/ai-modules/___reports/scripts/generate-dashboard.js`
   - Publique resumo em `BREAK-ROOM.md` ou na task ativa.
4. **Rodar Diagnóstico de Saúde**
   - Siga `../___analysis/tools/tool--qa-health-check.md` para validar sincronização de regras (IDE / workflows).
5. **Aplicar auto-correções (opcional)**
   - Se persistirem avisos, execute `../___analysis/tools/tool--qa-fix-warnings.md`.

---

## 🛠️ Ferramentas Essenciais
- `.ai-doc/kernel/scripts/system/update-ai-rules.js` → sincroniza regras após ajustes.
- `.ai-doc/ai-modules/___analysis/scripts/docs/fix-docs-warnings.js` → aplica correções sugeridas pelo lint.
- `.ai-doc/kernel/scripts/system/read-memory.js` → audita memória compartilhada antes do diagnóstico.

---

## 🔙 Navegação
*   [🏠 Voltar ao Menu Principal](tool--space-root.md)
