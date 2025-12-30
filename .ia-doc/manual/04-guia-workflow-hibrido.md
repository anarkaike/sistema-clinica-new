
## 4. Arquitetura de Componentes da IA

Para suportar decisões estruturadas e componentes reutilizáveis, a `.ai-smart-doc` utiliza o conceito de **Componentes Complexos**.

### O que é um Componente?
Um componente não é apenas um arquivo, mas um conjunto de recursos que definem uma funcionalidade ou conhecimento:

1.  **Documentação (`.md`)**: A explicação humana e instruções para a IA.
2.  **Lógica (`.js`)**: Scripts automatizados para executar tarefas.
3.  **Memória (`.json`)**: "Single Source of Truth" (Fonte da Verdade) para dados estruturados.

### A Pasta `memory/`
A pasta `.ai-smart-doc/memory/` atua como o banco de dados do estado do projeto (similar ao `config/` do Laravel ou Store do Vuex).

*   **`project-state.json`**: Define o foco atual, sprint e status.
*   **`tech-stack.json`**: Define as tecnologias permitidas e versões.
*   **`user-preferences.json`**: Ajusta o comportamento da IA.

**Regra de Ouro**: Se uma informação é estruturada e muda com frequência (ex: Sprint Atual), ela deve estar no JSON. O Markdown pode referenciar ou ser gerado a partir desse JSON.
