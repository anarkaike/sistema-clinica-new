---
type: task
status: in_progress
priority: medium
owner: AI-ORIONZEN (Junio Vitorino)
start_date: 2026-01-05
epic_id: null
clickup_id: 868gxmmgm
clickup_url: https://app.clickup.com/t/868gxmmgm
---

# Implementar Sensores de Qualidade Proativa

> **Criado em**: 2026-01-05 | **Solicitante**: Junio Vitorino  
> **Resumo**: Ampliar o monitoramento preventivo (lint, testes e métricas) para que cada entrega execute checagens automáticas e reporte riscos antes de impactar o time.

## Contexto
O fluxo atual depende de lembretes manuais para rodar lint, testes e scanners de saúde. Isso faz com que problemas só apareçam após merge ou em QA tardio. Precisamos mapear os sensores existentes, padronizar quais devem rodar por tipo de entrega e incluir recomendações automáticas dentro das respostas do agente.

## 🎯 Objetivo
Definir e automatizar uma matriz “tipo de entrega x sensores obrigatórios” que:
- garanta execução consistente de lint, testes e dashboards;
- gere recomendações automáticas nas respostas; e
- registre telemetria dos sensores executados para futura auditoria.

Assim, cada entrega passa por checagens preventivas antes de seguir para revisão/merge.

## 🗺️ Mapa de Contexto do Projeto

### 📚 Documentação Relacionada
- [.ai-doc/ai-modules/___analysis/tools/tool--qa-health-check.md](../../ai-modules/___analysis/tools/tool--qa-health-check.md) – Checklist oficial de saúde.
- [.ai-doc/ai-modules/___analysis/tools/tool--qa-lint.md](../../ai-modules/___analysis/tools/tool--qa-lint.md) – Fluxo do linter de docs/tasks.
- [.ai-doc/ai-modules/___reports/tools/tool--dashboard.md](../../ai-modules/___reports/tools/tool--dashboard.md) – Geração de dashboards para reportar saúde do projeto.
- [package.json](../../package.json) – Scripts npm com lint/test/playwright.

### 🔬 Análises Prévias
- *(Nenhuma análise prévia diretamente relacionada.)*

### 📋 Tasks Relacionadas
- *(Nenhuma task vinculada diretamente a sensores de qualidade.)*

### 💻 Arquivos de Código Principais
- `.ai-doc/kernel/scripts/system/health-check.js` – Base do checklist de saúde (a confirmar durante o inventário).
- `package.json` / `pnpm-lock.yaml` – Scripts de lint/test que precisam ser disparados automaticamente.
- `tests/` (PHP + Playwright + Vitest) – Conjunto de suites que serão sugeridas conforme contexto da entrega.

## 📚 Contexto Herdado (Análise)
*(Vazio – não há análise migrada.)*

## ✅ Checklist / Passo a Passo
- [ ] Inventariar sensores existentes (lint, testes PHP, Playwright, Vitest, dashboards) e seus gatilhos atuais.
- [ ] Definir matriz "tipo de entrega" x "sensores obrigatórios" e documentar.
- [ ] Automatizar recomendações nas respostas (template em `.ai-instructions.md` / `.cursorrules`).
- [ ] Demonstrar execução completa em uma entrega piloto e anexar evidências.

## 🛠 Plano de Implementação
1. **Inventário & classificação** – mapear sensores atuais (scripts npm, workflows, playbooks) e definir níveis (obrigatório/opcional).
2. **Matriz & documentação** – publicar matriz em README/tool e atualizar templates de resposta com recomendações dinâmicas.
3. **Automação** – criar rotina/workflow que sugira ou execute sensores conforme o tipo de entrega.
4. **Piloto** – aplicar a matriz em uma task recente, registrar logs/outputs e ajustar conforme feedback.

## 📏 Definição de Pronto (DoD)
- [ ] Inventário publicado na task.
- [ ] Matriz anexada e referenciada nas instruções/tarefas.
- [ ] Templates de resposta atualizados para incluir os sensores.
- [ ] Execução piloto registrada com logs/comandos.

## 📢 Observações Finais
Coordenar com o módulo ___responses para ajustar o formato das respostas e evitar aumento excessivo de verborragia. Registrar qualquer script adicional em `.ai-doc/kernel/scripts/system/`.

## 📜 Histórico de Alterações
| Data | Autor | Alteração |
| --- | --- | --- |
| 2026-01-05 | AI-ORIONZEN | Task criada para ampliar sensores proativos. |
| 2026-01-05 | AI-ORIONZEN | Adicionados Objetivo, Plano e Histórico para adequar ao lint. |
