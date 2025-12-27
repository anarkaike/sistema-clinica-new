> 🍞 **Caminho**: [Home](../../../README.md) > [Manual Técnico](../README.md) > [Erros Conhecidos](./README.md) > Protocolo

# 🚨 Protocolo de Gestão de Erros Conhecidos

Este documento define o padrão obrigatório para **Agentes de IA** e **Desenvolvedores** ao lidar com erros, exceções e bugs no sistema.

> **Objetivo:** Transformar cada erro encontrado em aprendizado documentado, evitando que a mesma solução precise ser "redescoberta" múltiplas vezes.

---

## 1. 🔍 Antes de Corrigir (Fase de Investigação)

Antes de propor qualquer correção de código, o Agente **DEVE** verificar se o erro já é conhecido.

1.  **Consultar a Base de Conhecimento**:
    *   Verifique a pasta: `docs/40--tech-manual/60--known-errors/`
    *   Procure por arquivos que descrevam sintomas ou mensagens de erro similares.
2.  **Se encontrar um erro documentado**:
    *   Siga a solução proposta no documento.
    *   Se a solução funcionar, ótimo.
    *   Se a solução **não** funcionar, você encontrou um novo cenário. Atualize o documento existente com os novos detalhes.

---

## 2. 📝 Após Corrigir (Fase de Documentação)

Se você encontrou um erro **não documentado** ou um cenário novo para um erro existente, é **OBRIGATÓRIO** criar ou atualizar um registro de erro.

### Onde salvar?
*   Crie um novo arquivo Markdown em: `docs/40--tech-manual/60--known-errors/`
*   **Nome do arquivo**: Use um padrão descritivo, ex: `erro-conexao-postgres-docker.md` ou `bug-renderizacao-modal-antdesign.md`.

### Modelo de Documentação (Template)

Use o seguinte formato para documentar o erro:

```markdown
# [Título Curto do Erro]

> **Status**: Resolvido | **Data**: AAAA-MM-DD
> **Tags**: #backend #postgres #docker (use tags relevantes)

## 1. DESCRIPTION (O Problema)
Descrição concisa do erro.
- **Mensagem de Erro**: `Cole a exceção ou log aqui`
- **Sintomas**: O que o usuário vê? (ex: Tela branca, Timeout, Erro 500)

## 2. SCENARIO (O Cenário)
Em que situação isso acontece?
- **Ambiente**: Local (Docker), Produção, Staging?
- **Passos para Reproduzir**:
  1. Acessar página X
  2. Clicar em Y
  3. ...

## 3. ROOT CAUSE (A Causa Raiz)
Explicação técnica do porquê o erro ocorreu.
- Ex: "O container do banco não estava expondo a porta correta para o host."
- Ex: "A versão do Ant Design mudou a API do componente Modal."

## 4. STRATEGIES (Estratégias Tentadas)
Liste o que foi tentado e não funcionou (para evitar repetição futura).
- [x] Tentativa 1: Reiniciar container (Falhou - erro persistiu)
- [x] Tentativa 2: Alterar .env (Falhou - variável incorreta)

## 5. SOLUTION (A Solução Definitiva)
Qual foi a estratégia que funcionou e qual o resultado?
- **Correção**: "Ajuste no arquivo docker-compose.yml adicionando `ports: ...`"
- **Código Alterado**:
  ```yaml
  # Exemplo de diff ou código final
  ```
- **Resultado**: "Conexão restabelecida e migrações rodaram com sucesso."

## 6. PREVENTION (Prevenção)
Como evitar que isso aconteça novamente? (Opcional)
- Ex: "Adicionar healthcheck no docker-compose."
```

---

## 3. 🤖 Instrução para IAs

Ao corrigir um bug complexo, **NÃO** considere a tarefa concluída até que o arquivo de "Erro Conhecido" tenha sido criado ou atualizado.
