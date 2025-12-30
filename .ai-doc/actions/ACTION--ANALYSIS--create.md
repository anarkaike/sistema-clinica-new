---
type: action
---

# 🔎 Protocolo: Nova Análise

> **ID**: `NOVA-ANALISE`
> **Objetivo**: Criar um documento de investigação preliminar antes de codificar.
> **Contexto**: O usuário tem uma ideia vaga, um problema complexo ou precisa de uma decisão arquitetural.

---

## 🤖 Instruções para o Agente de IA

### 1. 🗣️ Entrevista Inicial

Pergunte ao usuário:
1.  **Tópico da Análise**: Sobre o que vamos investigar? (Ex: "Performance do Dashboard", "Integração com Gateway X").
2.  **Escopo**: O que deve ser coberto? (Banco de dados, Frontend, Segurança, etc.).
3.  **Arquivos/Pastas Foco**: Onde devo olhar no código atual?

### 2. 🕵️ Verificação de Duplicidade e Conexões

Antes de criar qualquer arquivo, faça uma varredura profunda:

1.  **Busca de Antecedentes**: Pesquise palavras-chave do tópico em `docs/80--analyses-wip/*` (especialmente arquivos com 'analise' no nome).
2.  **Cenário A: Análise Já Existente (Mesmo Tópico)**
    *   **Ação**: NÃO crie novo arquivo.
    *   **Procedimento**:
        1.  Leia o arquivo existente.
        2.  Adicione uma nova seção `## 🔄 Continuação da Análise {DATA}`.
        3.  Prossiga com a investigação a partir dali.
3.  **Cenário B: Análise Correlata (Tópico Similar/Complementar)**
    *   **Ação**: Crie o novo arquivo, mas cruze as referências.
    *   **Procedimento**:
        1.  No *NOVO* arquivo, adicione seção `## 🔗 Referências Cruzadas` citando a análise antiga.
        2.  No *ANTIGO* arquivo, adicione nota: `> **Nota**: Ver análise complementar em [LINK-NOVA-ANALISE]`.

### 3. 🕸️ Mapeamento de Contexto (Obrigatório)

Durante a investigação, você **DEVE** buscar conexões em todo o projeto e adicionar as seguintes seções ao corpo do arquivo:

```markdown
## 🗺️ Mapa de Contexto do Projeto

**📚 Documentação Relacionada:**
- [Título do Doc](caminho) - *Breve explicação da relação*

**🔬 Análises Prévias:**
- [Título da Análise](caminho) - *Link para análise se houver*

**📋 Tasks Relacionadas:**
- [ID/Nome Task](caminho) (Status: In-Dev) - *O que tem a ver?*

**💻 Arquivos de Código Principais (Foco):**
- [Caminho do Arquivo](caminho) - *O que é?*
- [Caminho do Arquivo](caminho) - *O que é?*
```

### 4. 🕵️ Investigação Técnica

1.  Leia os arquivos de código indicados e explore referências (use os mesmos arquivos identificados no Mapa de Contexto acima).
2.  Identifique padrões existentes, gargalos ou limitações.
3.  Não altere código nesta etapa. Apenas leia.

### 5. 📄 Geração do Documento

Crie (ou atualize) o arquivo na pasta `docs/10--tasks/33--in-dev/` (como uma task de análise).

**Nome Sugerido**: `docs/10--tasks/33--in-dev/{PERSONA}--ANALISE-{YYYYMMDD}--{TOPICO}.md`

**Estrutura do Documento (Use template `TPL--DOC--analysis-rfc.md`):**
1.  **Problema/Contexto**: O que motivou a análise.
2.  **Estado Atual**: Como o sistema funciona hoje.
3.  **Opções de Solução**: Liste alternativas (Prós e Contras).
4.  **Recomendação**: Qual a melhor abordagem na opinião da IA?
5.  **Plano de Ação**: Esboço das tasks necessárias.

### 6. 🏁 Conclusão

Entregue o link do documento gerado e pergunte:
*"Gostaria de transformar a 'Recomendação' em uma Task agora? (Posso usar o fluxo NOVA-TASK-ANALISE)"*


## 📜 Histórico de Alterações

| Data | Autor | Descrição |
| :--- | :--- | :--- |
| 2025-12-30 | AI System | Padronização automática de estrutura e metadados. |

