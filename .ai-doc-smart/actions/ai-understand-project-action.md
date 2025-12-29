# 🔍 Action: Entender Projeto

> **Objetivo**: Fornecer ao Agente de IA uma visão contextual profunda e atualizada do estado do projeto, permitindo que ele responda perguntas ou inicie tasks com precisão.

## 🤖 Instruções para o Agente

Siga rigorosamente este roteiro para executar esta ação:

### 1. ⚙️ Execução de Script
Execute o script de análise que varre o sistema de arquivos e o git:

```bash
node .ai-doc-smart/scripts/analyze-project.js
```

### 2. 📥 Leitura de Dados
Após a execução, leia o conteúdo do arquivo gerado na raiz do projeto:

*   **Arquivo Alvo**: `project-context-summary.txt`
*   **Ação**: Ingestão completa do conteúdo.

### 3. 🧠 Processamento e Síntese
Com os dados em "memória", combine-os com seu conhecimento dos conceitos centrais (`.ai-doc-smart/concepts/`) e elabore um resumo executivo contendo:

1.  **Estado do Código**: Quais linguagens dominam? Qual o volume de testes?
2.  **Estado do Trabalho**: O que está sendo feito agora? (Baseado nas tasks "In Dev").
3.  **Estado do Versionamento**: Em qual branch estamos? Qual foi o último commit?
4.  **Alerta de Gargalos**: Se houver muitas tasks em "In Dev" ou poucos testes, alerte o usuário.

### 4. 📤 Entrega Final
Apresente a resposta ao usuário no seguinte formato:

> **📊 Resumo do Contexto Atual**
>
> *   **Branch**: `[Nome da Branch]`
> *   **Foco Atual**: `[Listar Tasks Ativas]`
> *   **Saúde do Código**: `[X] Arquivos PHP, [Y] Arquivos Vue, [Z] Testes`
>
> **💡 Insight**: `[Sua observação sobre o estado do projeto]`

---
**Nota**: Não mostre o conteúdo bruto do `.txt` a menos que solicitado. Interprete os dados.
