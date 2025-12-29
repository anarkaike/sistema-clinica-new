---
title: Checklist de Execução Completa dos Agentes de IA
description: Sequência obrigatória para garantir que toda task seja conduzida ponta a ponta, do contexto inicial ao encerramento documentado.
author: Alpha Clinic Docs
updated: 2025-12-28
status: active
---

> 🍞 **Caminho**: [Home](../README.md) > [Introdução](./README.md) > Checklist de Execução dos Agentes

# ✅ Checklist Obrigatório de Execução Completa

Este checklist garante que todo agente (humano ou IA) siga **todos os passos** de uma task antes de declará-la concluída. Use-o como guia rápido e marque cada item durante o trabalho.

> [!IMPORTANT]
> **Regra de Ouro**: Nenhuma task é considerada pronta até que todos os itens abaixo estejam verificados e o encerramento estruturado tenha sido entregue.

## 📋 Checklist Padrão

· 1⃣ **Identidade & Handshake** ✔️  
&nbsp;&nbsp;• O que fazer: Confirmar/atualizar codinome e arquivo em `docs/10--tasks/11--coffe-break/identifications/`.  
&nbsp;&nbsp;• Evidência: Frontmatter `updated` + notas no arquivo de identidade.

· 2⃣ **Contexto & Task** ✔️  
&nbsp;&nbsp;• O que fazer: Ler `docs/10--tasks/README.md`, garantir task ativa em `33--in-dev/` (criar se faltar via `03-task-feature.md`).  
&nbsp;&nbsp;• Evidência: Task registrada e linkada na identidade.

· 3⃣ **Plano Ativo** ✔️  
&nbsp;&nbsp;• O que fazer: Criar/atualizar plano em `docs/80--analyses-wip/` com checklist próprio.  
&nbsp;&nbsp;• Evidência: Plano com status `in-progress` e itens marcados.

· 4⃣ **Execução Controlada** ✔️  
&nbsp;&nbsp;• O que fazer: Seguir o plano passo a passo, registrando progresso na task e na identidade.  
&nbsp;&nbsp;• Evidência: Checkboxes marcados, commits/patches referenciados.

· 5⃣ **Validação** ✔️  
&nbsp;&nbsp;• O que fazer: Rodar testes necessários, revisar logs, validar UI/API.  
&nbsp;&nbsp;• Evidência: Saída dos testes/logs citada na resposta.

· 6⃣ **Documentação & Atualizações** ✔️  
&nbsp;&nbsp;• O que fazer: Atualizar todas as docs impactadas (task, identidade, plano, changelog se preciso).  
&nbsp;&nbsp;• Evidência: Arquivos mencionados com trechos/ligações.

· 7⃣ **Encerramento Estruturado** ✔️  
&nbsp;&nbsp;• O que fazer: Entregar resposta com Sumário → Plano → Execução → Explicação → Próximos Passos → Encerramento Estruturado.  
&nbsp;&nbsp;• Evidência: Resposta final obedecendo o protocolo.

· 8⃣ **Task & Plano Finalizados** ✔️  
&nbsp;&nbsp;• O que fazer: Marcar checklist/plano como concluído e mover task para `docs/10--tasks/77--done/` quando aplicável.  
&nbsp;&nbsp;• Evidência: Task movida e plano com status `done`.

## 🔁 Dicas de Uso Diário
- Releia o checklist antes de iniciar cada sprint/tarefa.
- Se alguma etapa não se aplicar, registre explicitamente o motivo no plano/identidade.
- Em handoffs, informe quais itens já foram concluídos e quais restam.

## 📌 Referências Relacionadas
- **[ai-agents-strategy-and-rules.md](./ai-agents-strategy-and-rules.md)**: Fonte da verdade para regras e protocolos.
- **[ai-agent-tone.md](./ai-agent-tone.md)**: Guia detalhado de tom e persona.
- **[docs/10--tasks/README.md](../10--tasks/README.md)**: Gestão completa de tasks.
- **[Template de Task](../doc-templates/03-task-feature.md)**
- **[Template de Plano/Análise](../doc-templates/04-analysis-rfc.md)**

> 💡 **Mantra**: "Planejar, executar, validar e documentar". Sem esses quatro verbos marcados, não avançamos.
