---
type: task
status: in_progress
priority: medium
owner: AI-ORIONZEN (Junio Vitorino)
start_date: 2026-01-05
epic_id: null
clickup_id: 868gxmmgp
clickup_url: https://app.clickup.com/t/868gxmmgp
---

# Conectar Contexto Cruzado & Recomendações Estratégicas

> **Criado em**: 2026-01-05 | **Solicitante**: Junio Vitorino  
> **Resumo**: Integrar docs, epics, tasks e código em um fluxo único, permitindo que cada entrega apresente impactos estratégicos e dependências de forma automática.

## Contexto
O agente possui visibilidade parcial de docs, tasks e epics, porém essas fontes não são correlacionadas durante a execução diária. Ao finalizar entregas, muitas vezes o roadmap e os stakeholders não recebem insights sobre impactos ou oportunidades. Precisamos definir um mapeamento automático de contexto, conectar referenciais (docs/epics/tasks) e garantir que cada resposta finalize com recomendações estratégicas.

## 🎯 Objetivo
Construir um “grafo de contexto” que consolide:
- estado atual (project-state, epics ativos, tarefas em progresso);
- referências de documentação e código relacionadas a cada entrega; e
- recomendações estratégicas geradas automaticamente no final das respostas.

Esse objetivo garante que toda entrega informe impactos e dependências de maneira padronizada.

## 🗺️ Mapa de Contexto do Projeto

### 📚 Documentação Relacionada
- [.ai-doc/data/memory/project-state.json](../../data/memory/project-state.json) – Fonte da verdade sobre fase/sprint/epics ativos.
- [.ai-doc/ai-modules/___epics/instruction.md](../../ai-modules/___epics/instruction.md) – Fluxos de criação e manutenção de epics.
- [.ai-doc/ai-modules/___tasks/instruction.md](../../ai-modules/___tasks/instruction.md) – Protocolo para mapear contexto dentro das tasks.
- [docs/40--tech-manual/README.md](../../docs/40--tech-manual/README.md) – Guia técnico das entidades e padrões.

### 🔬 Análises Prévias
- *(Nenhuma análise prévia diretamente relacionada.)*

### 📋 Tasks Relacionadas
- `AI-ORIONZEN--TASK-20260105--autonomia-operacional.md` – Habilita execução autônoma dos fluxos necessários.
- `AI-ORIONZEN--TASK-20260105--qualidade-proativa.md` – Complementa com sensores que alimentarão os insights estratégicos.

### 💻 Arquivos de Código Principais
- `.ai-doc/data/memory/project-state.json` – arquivo a ser lido/atualizado durante o mapeamento.
- `.ai-doc/ai-modules/___responses/instruction.md` – precisa receber instruções sobre novos blocos de resposta.
- `.ai-doc/kernel/scripts/reports/analyze-project.js` – fonte para extrair relação entre artefatos.

## 📚 Contexto Herdado (Análise)
*(Vazio – não há análise migrada.)*

## ✅ Checklist / Passo a Passo
- [ ] Definir modelo de "contexto cruzado" (docs, tasks, epics, código) e registrar na task.
- [ ] Implementar mecanismo de busca/atualização que leia `project-state`, epics e tasks relacionadas automaticamente.
- [ ] Atualizar templates de resposta/task para incluir bloco de recomendações estratégicas.
- [ ] Demonstrar uso em uma entrega real com referências cruzadas documentadas.

## 🛠 Plano de Implementação
1. **Modelagem** – definir campos obrigatórios do grafo (artefato, tipo, relação, impacto) e registrar no README.
2. **Coleta** – criar script/rotina que leia `project-state`, epics e tasks para montar o grafo incrementalmente.
3. **Integração em respostas** – atualizar módulo ___responses para consumir esse grafo e renderizar recomendações.
4. **Piloto** – aplicar o modelo em uma task existente e registrar evidências para validação.

## 📏 Definição de Pronto (DoD)
- [ ] Modelo documentado e versionado.
- [ ] Script ou rotina descrita/implementada para coleta automática.
- [ ] Templates atualizados e sincronizados com rules das IDEs.
- [ ] Exemplo real anexado com insights estratégicos derivados do modelo.

## 📢 Observações Finais
Essa frente depende das outras duas para ter dados confiáveis (autonomia para rodar fluxos e sensores de qualidade para nutrir insights). Planejar entregas coordenadas para evitar inconsistências.

## 📜 Histórico de Alterações
| Data | Autor | Alteração |
| --- | --- | --- |
| 2026-01-05 | AI-ORIONZEN | Task criada com mapeamento inicial de contexto cruzado. |
| 2026-01-05 | AI-ORIONZEN | Adicionados Objetivo, Plano e Histórico para atender regras do lint. |
