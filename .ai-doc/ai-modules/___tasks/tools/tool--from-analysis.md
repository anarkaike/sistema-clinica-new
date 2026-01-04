---
type: action
---

# 📊 Protocolo: Nova Task a partir de Análise

> **ID**: `NOVA-TASK-ANALISE`
> **Objetivo**: Converter um documento de análise técnica ou RFC em uma task executável.
> **Contexto**: O usuário já possui um arquivo de análise (geralmente em `.ai-doc/data/analysis/findings/` ou similar) e quer transformá-lo em ação.

---

## 🤖 Instruções para o Agente de IA

### 1. 📥 Leitura da Fonte

1.  Pergunte ao usuário qual arquivo de análise deve ser processado.
    *   *Sugestão*: Liste os arquivos recentes em `.ai-doc/data/analysis/findings/` ou `.ai-doc/data/tasks/55--backlog/` se houver.
2.  Leia o conteúdo completo do arquivo de análise.

### 2. 🧠 Processamento (Conversão)

Analise o documento fonte e extraia:
1.  **Objetivos Claros**: O que precisa ser codificado?
2.  **Complexidade**: Estime se precisa ser dividido em sub-tasks.
3.  **Dependências**: Identifique pré-requisitos.

### 3. 📝 Criação da Task

Execute o protocolo **[NOVA-TASK](instruction.md)**, mas **preenchendo automaticamente** os campos com base na análise:

*   **Título**: Derivado do título da análise.
*   **Contexto**: Resumo da análise + Link para o arquivo original (Rastreabilidade).
    *   *Exemplo*: "Esta task implementa a solução desenhada na análise: [Link para Análise](../../analysis/findings/ANALISE-XYZ.md)"
*   **Checklist**: Converta as recomendações técnicas da análise em passos executáveis.
*   **Mapa de Contexto**: Copie (e enriqueça se necessário) o Mapa de Contexto já existente na análise.


### 4. 🔄 Movimentação (Opcional)

Pergunte ao usuário:
*"Devo mover o arquivo de análise original para a pasta da task ou mantê-lo onde está?"*

### 5. ✅ Finalização

Apresente a task gerada e peça aprovação do checklist antes de iniciar.


## 📜 Histórico de Alterações

| Data | Autor | Descrição |
| :--- | :--- | :--- |
| 2025-12-30 | AI System | Padronização automática de estrutura e metadados. |

