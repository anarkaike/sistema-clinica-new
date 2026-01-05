---
type: action
---

# 🔍 Action: Analisar Projeto (Snapshot)
> **ID**: `tool--init-analyze.md`
> **Contexto**: Inicialização ou Reciclagem de Contexto.
> **Tipo**: `ACTION` (Análise)

---

## 🎯 Objetivo
Gerar um "snapshot" atualizado do estado do projeto, varrendo a estrutura de pastas, identificando tecnologias e listando o trabalho em andamento.

## 🤖 Instruções de Execução

### 1. ⚙️ Executar Script
Execute o script de análise:

```bash
node .ai-doc/kernel/scripts/reports/analyze-project.js
```

### 2. 📥 Ingestão de Contexto
O script gerará um arquivo de resumo (geralmente `project-context-summary.txt` ou similar na raiz).
Leia este arquivo para atualizar sua "memória" de curto prazo sobre o projeto.

### 3. 📊 Relatório (Opcional)
Se solicitado pelo usuário, apresente um resumo estatístico:
*   Linguagens predominantes.
*   Número de Tasks ativas.
*   Cobertura de testes (se disponível).

---

## 🔗 Referências
*   [Script de Análise](../../kernel/scripts/reports/analyze-project.js)

## 📜 Histórico de Alterações

| Data | Autor | Descrição |
| :--- | :--- | :--- |
| 2025-12-30 | AI System | Padronização automática de estrutura e metadados. |

