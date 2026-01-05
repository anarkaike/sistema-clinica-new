---
type: action
---

# 🧹 PROTOCOLO: MANUTENÇÃO DE RELATÓRIOS & CACHE

**ID:** `tool--reports-maintenance.md`  
**Contexto:** rodar periodicamente para manter `.ai-doc/data/reports` limpo, o cache de templates atualizado e garantir que não existam relatórios obsoletos.

---

## 🎯 Objetivo
Padronizar as rotinas de housekeeping do módulo `___reports`:
- Limpar versões antigas dos relatórios (ou arquivá-las).
- Regenerar o cache de templates (`templates-index.json`) quando necessário.
- Validar que os playbooks e scripts associados estão alinhados ao layout atual.

---

## 🤖 Instruções de Execução

### 1. Checklist inicial
1. Rode `npm run ai:build` para garantir que o cache de templates está atualizado.
2. Liste os relatórios existentes:
   ```bash
   ls .ai-doc/data/reports
   ```
3. Identifique relatórios com mais de *N* dias (ajuste conforme necessidade, ex.: 14 dias).

### 2. Arquivar ou limpar
1. Para cada relatório antigo:
   - Se ainda for relevante, mova para `.ai-doc/data/reports/archive/`.
   - Caso contrário, remova.
2. Registre o que foi arquivado no Coffee Break ou na task de manutenção ativa.

### 3. Validar scripts e templates
1. Confirme que os scripts (`generate-dashboard.js`, `lint-docs.js`, etc.) apontam para os templates `tmp--reports--*.md`.
2. Caso detecte mudanças recentes em templates, rode novamente:
   ```bash
   npm run ai:build
   ```
3. Se os templates globais foram alterados, verifique se há overrides nos módulos que precisam ser revalidados.

### 4. Health-check rápido
1. Execute `npm run ai:dashboard` e `npm run ai:lint` (se aplicável) para garantir que os relatórios ainda são gerados sem erros.
2. Caso haja falhas, abra uma task ou registre no Coffee Break.

### 5. Registrar resultado
1. Atualize a task responsável ou abra um log no Coffee Break:
   - Data, ações realizadas (arquivado, re-gerado, etc.).
   - Pendências/alertas encontrados.

---

## ✅ Critérios de Sucesso
- `.ai-doc/data/reports/` contém apenas relatórios recentes + os que devem ser mantidos.
- Cache de templates atualizado (`.ai-doc/data/cache/templates-index.json`).
- Todos os scripts apontam para `tmp--reports--*.md`.
- Health-check dos relatórios (`dashboard`, `lint`) executado após a manutenção.

---

## 🔗 Referências
- `.ai-doc/data/reports/`
- `.ai-doc/data/cache/templates-index.json`
- `tool--dashboard.md`
- `tool--status-snapshot.md`
- `tool--publish-report.md`
- `npm run ai:build`, `npm run ai:dashboard`, `npm run ai:lint`

---

## 📜 Histórico
| Data | Autor | Descrição |
| :--- | :--- | :--- |
| 2026-01-04 | AI Kernel | Criação do protocolo de manutenção de relatórios. |
