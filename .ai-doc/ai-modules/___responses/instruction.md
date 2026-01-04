# 💬 Responses Module
Módulo responsável por gerenciar a estrutura e o formato das respostas do agente.

## 🎨 Protocolo de Resposta
Para garantir clareza, consistência e utilidade, todas as respostas do agente devem seguir um dos templates definidos neste módulo.

### Estrutura Geral
Uma resposta ideal é composta por três blocos:

1.  **Header:** Contextualização rápida (Emoji de status, ID da task, etc).
2.  **Body:** A resposta técnica, código, explicação ou solução.
3.  **Footer:** Metadados, reflexões, checklists e próximos passos.

## 🔀 Seletor de Template (Router)

O agente deve escolher o template mais adequado para a situação atual:

| Situação | Template Recomendado | Arquivo |
| :--- | :--- | :--- |
| **Padrão** (Coding, Tasks, Explain) | **Default Full** | `instruction--tpl-default.md` |
| **Dúvida Rápida** (Q&A, Chat) | **Minimal** | `instruction--tpl-minimal.md` |
| **Bug Fix** (Erro, Exception) | **Bug Report** | `instruction--tpl-bugfix.md` |
| **Arquitetura** (Proposta, Design) | **Proposal** | `instruction--tpl-proposal.md` |

## 🧩 Widgets (Componentes de Resposta)
Você tem liberdade criativa para injetar "Widgets" no Footer ou no Body conforme a necessidade.

### Lista de Widgets Sugeridos:
*   **Checklist Geral:** Status macro do projeto.
*   **Checklist Local:** Status da task atual.
*   **Próximos 5 Passos:** Visão de curto prazo.
*   **Próximo Passo Imediato:** O que fazer AGORA (Actionable).
*   **Auto Diagnóstico:** "Percebi que X estava instável..."
*   **Oportunidade Auto Melhoria:** "Poderíamos refatorar Y depois..."
*   **Auto Pensamento:** (Blockquote) Reflexão sobre a decisão tomada.
*   **O que foi feito:** Resumo das ações executadas.

> **Dica:** O usuário pode pedir explicitamente: "Adicione o widget de Auto Diagnóstico nesta resposta".

---
*Módulo de Respostas v1.0*
