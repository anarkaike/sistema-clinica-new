# 🧪 Action Space: Qualidade & Manutenção
> **ID**: `ACTION--SPACE--quality.md`
> **Contexto**: Ferramentas para garantir a integridade, padronização e saúde do projeto.
> **Tipo**: `SPACE` (Sub-Menu)

---

## ⚡ Ações de Qualidade (QA Actions)

> Objetivo: manter o ecossistema IA-first íntegro. Sempre que detectar divergências entre código e documentação, passe por este hub antes de alterar qualquer arquivo.

### 🧹 Linting & Validação
*   **Validar Documentação**: `ACTION--QA--lint-docs.md`
    *   *Uso*: Verifica se os arquivos MD seguem os templates e regras.
    *   *Comando*: `node .ai-doc/scripts/docs/lint-docs.js`

### 📊 Relatórios & Métricas
*   **Gerar Dashboard do Projeto**: `ACTION--REPORT--generate-dashboard.md`
    *   *Uso*: Cria visão geral de tasks e evolução de qualidade.
    *   *Comando*: `node .ai-doc/scripts/reports/generate-dashboard.js`

### 🩺 Playbooks & Correções
*   **Diagnóstico de Saúde**: `ACTION--QA--health-check.md`
    *   *Uso*: Rodar checklist completo (lint → dashboards → cofres) antes de grandes entregas.
*   **Auto-Correção de Sistema**: `ACTION--SYSTEM--self-correction.md`
    *   *Uso*: Corrigir automaticamente links quebrados/formatos inválidos.
*   **Fix Warnings**: `ACTION--QA--fix-warnings.md`
    *   *Uso*: Aplicar patches sugeridos pelos scripts de QA.

---

## 🧭 Checklist Operacional
1. **Conferir estado atual**
   - Leia `docs/10--tasks/11--coffe-break/spaces/BREAK-ROOM.md` para capturar alertas.
   - Consulte `docs/80--analyses-wip/RELATORIO-PADROES-E-LACUNAS.md` para histórico.
2. **Executar lint**
   - `node .ai-doc/scripts/docs/lint-docs.js`
   - Corrija arquivos reportados usando os templates correspondentes.
3. **Gerar dashboard**
   - `node .ai-doc/scripts/reports/generate-dashboard.js`
   - Publique resumo em `BREAK-ROOM.md` ou na task ativa.
4. **Rodar Diagnóstico de Saúde**
   - Siga `ACTION--QA--health-check.md` para validar sincronização de regras (IDE / workflows).
5. **Aplicar auto-correções (opcional)**
   - Se persistirem avisos, execute `ACTION--SYSTEM--self-correction.md`.

---

## 🛠️ Ferramentas Essenciais
- `.ai-doc/scripts/update-ai-rules.js` → sincroniza regras após ajustes.
- `.ai-doc/scripts/docs/fix-docs-warnings.js` → aplica correções sugeridas pelo lint.
- `.ai-doc/scripts/system/read-memory.js` → audita memória compartilhada antes do diagnóstico.

---

## 🔙 Navegação
*   [🏠 Voltar ao Menu Principal](ACTION--SPACE--root.md)
