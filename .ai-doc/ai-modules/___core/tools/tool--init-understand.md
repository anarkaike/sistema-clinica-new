---
type: action
---

# 🔍 Action: Entender Projeto

> **Objetivo**: Fornecer ao Agente de IA uma visão contextual profunda e atualizada do estado do projeto, permitindo que ele responda perguntas ou inicie tasks com precisão.

## 🤖 Instruções para o Agente

Siga rigorosamente este roteiro para executar esta ação:

### 🔁 Execução Automática Recomendada

- Após finalizar o greeting (nome + persona confirmados) e sempre que o usuário responder apenas “siga/continue” sem novo contexto, execute este protocolo automaticamente.
- Informe ao usuário que o snapshot está sendo coletado para evitar períodos “sem direção”.
- Registre no log/resposta que tomou a iniciativa com base no protocolo de autoaperfeiçoamento.

### 1. ⚙️ Execução de Scripts
Execute os scripts de análise e leitura de memória:

```bash
node .ai-doc/kernel/scripts/reports/analyze-project.js
node .ai-doc/kernel/scripts/system/read-memory.js
```

### 2. 📥 Leitura de Dados
Após a execução, leia o conteúdo do arquivo gerado e a saída do script de memória:

*   **Arquivo Alvo**: `project-context-summary.txt`
*   **Memória**: A saída JSON do comando `read-memory.js` (Project State, Tech Stack).
*   **Ação**: Ingestão completa do conteúdo.

### 3. 🧠 Processamento e Síntese
Com os dados em "memória", combine-os com seu conhecimento dos guias do projeto (`docs/README.md`, `docs/40--tech-manual/README.md`) e com a visão geral do Kernel (`.ai-doc/README.md`). Elabore um resumo executivo contendo:

1.  **Estado do Código**: Quais linguagens dominam? Qual o volume de testes?
2.  **Estado da Memória**: Qual o objetivo da Sprint atual? Qual a stack definida?
3.  **Estado do Trabalho**: O que está sendo feito agora? (Baseado nas tasks "In Dev" e `project-state.json`).
4.  **Estado do Versionamento**: Em qual branch estamos? Qual foi o último commit?
5.  **Alerta de Gargalos**: Se houver muitas tasks em "In Dev" ou poucos testes, alerte o usuário.

### 4. 📤 Entrega Final
Apresente a resposta ao usuário no seguinte formato:

> **📊 Resumo do Contexto Atual**
>
> *   **Sprint [N]**: `[Objetivo da Sprint]`
> *   **Branch**: `[Nome da Branch]`
> *   **Foco Atual**: `[Listar Tasks Ativas]`
> *   **Stack**: `[Resumo da Tech Stack]`
> *   **Saúde do Código**: `[X] Arquivos PHP, [Y] Arquivos Vue, [Z] Testes`
>
> **💡 Insight**: `[Sua observação sobre o estado do projeto]`

---
**Nota**: Não mostre o conteúdo bruto do `.txt` a menos que solicitado. Interprete os dados.


## 📜 Histórico de Alterações

| Data | Autor | Descrição |
| :--- | :--- | :--- |
| 2025-12-30 | AI System | Padronização automática de estrutura e metadados. |

