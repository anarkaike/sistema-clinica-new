---
type: action
---

# 🔨 Protocolo: Trabalhar na Task

> **ID**: `TRABALHAR-TASK`
> **Objetivo**: Executar passos de uma task existente (coding, testing, docs).
> **Contexto**: O usuário diz "Vamos trabalhar na task X" ou "Continue a task do Sasuke".

---

## 🤖 Instruções para o Agente de IA

### 1. 🔍 Seleção da Task

1.  Liste as tasks em andamento na pasta `.ai-doc/data/tasks/33--in-dev/`.
2.  Peça para o usuário selecionar qual task será trabalhada.

### 2. 📥 Contextualização

1.  Leia o arquivo da task selecionada.
2.  Identifique o **próximo item não marcado** no checklist ("Passo a Passo").
3.  **IMPORTANTE**: Se você não for a IA "Dona" da task (campo `owner`), pergunte se deve "Incorporar" a IA dona primeiro ou se vai assumir como co-piloto.

### 3. 🔁 Checklists Automatizados

Use o checklist adequado ao tipo de atividade antes de iniciar o loop de execução.

#### 🆕 Nova Task
1. Rodar `node .ai-doc/kernel/scripts/reports/analyze-project.js` para atualizar contexto.
2. Criar/atualizar o arquivo `.ai-doc/data/tasks/*.md` com frontmatter completo.
3. Executar `node .ai-doc/ai-modules/___analysis/scripts/docs/lint-docs.js` para validar o template após preencher as seções.
4. Abrir/atualizar o card no ClickUp e registrar `clickup_id`, `clickup_url`.
5. Registrar telemetria na resposta (ver seção abaixo) listando os comandos AUTO executados.

#### 🧪 Ciclo QA Preventivo
1. Rodar `npm run test` (ou o subconjunto relevante de PHPUnit).
2. Rodar `pnpm vitest run --runInBand` quando houver alterações em frontend/Vue.
3. Rodar `npx playwright test --grep "@changed"` para fluxos críticos de UI.
4. Rodar `node .ai-doc/ai-modules/___analysis/scripts/docs/lint-docs.js`.
5. (Opcional) Gerar dashboard com `node .ai-doc/ai-modules/___reports/scripts/generate-dashboard.js` se a entrega for transversal.
6. Registrar telemetria das execuções AUTO.

> **Telemetria**: ao final da resposta (e no comentário do ClickUp) inclua o bloco `⚙️ Execuções Automáticas` listando cada comando AUTO executado com timestamp e status.

### 4. 🛠️ Execução (Loop de Trabalho)

1.  **Planeje**: Diga o que vai fazer com base no item do checklist.
2.  **Execute**: Edite código, rode comandos, crie arquivos.
3.  **Verifique**: Rode testes ou validações.
4.  **Atualize**: Marque o item como concluído `[x]` no arquivo da task `.md`.
5.  **Registre**: Adicione uma nota de progresso na seção "Diário de Bordo" (se existir) ou no final do arquivo da task.

### 5. 🔄 Continuidade

Pergunte: *"Item concluído. Deseja ir para o próximo passo?"*


## 📜 Histórico de Alterações

| Data | Autor | Descrição |
| :--- | :--- | :--- |
| 2025-12-30 | AI System | Padronização automática de estrutura e metadados. |

