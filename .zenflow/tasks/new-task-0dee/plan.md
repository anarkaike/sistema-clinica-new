# Corrigir bug

## Configuração
- **Caminho dos Artefatos**: {@artifacts_path} → `.zenflow/tasks/{task_id}`

---

## Etapas do Fluxo de Trabalho

### [x] Etapa: Investigação e Planejamento
<!-- chat-id: 8bd51293-4c88-43c6-a94f-b51c747917b9 -->

Analisar o relatório do bug e projetar uma solução.

1. Revisar a descrição do bug, mensagens de erro e logs
2. Esclarecer passos de reprodução com o usuário se não estiver claro
3. Verificar testes existentes para pistas sobre comportamento esperado
4. Localizar seções de código relevantes e identificar a causa raiz
5. Propor uma correção baseada na investigação
6. Considerar casos extremos e potenciais efeitos colaterais

Salvar as descobertas em `{@artifacts_path}/investigation.md` com:
- Resumo do bug
- Análise da causa raiz
- Componentes afetados
- Solução proposta

### [x] Etapa: Implementação
<!-- chat-id: 0a7370d4-4f27-41d2-9e33-2d85e3a9a81f -->
Ler `{@artifacts_path}/investigation.md`
Implementar a correção do bug.

1. Adicionar/ajustar teste(s) de regressão que falham antes da correção e passam depois
2. Implementar a correção
3. Executar testes relevantes
4. Atualizar `{@artifacts_path}/investigation.md` com notas de implementação e resultados dos testes

Se bloqueado ou incerto, perguntar ao usuário por direção.

### [x] Etapa: Traduzir tudo ao portugues
<!-- chat-id: 54ce3d41-fa02-49e7-8737-f17d6627ee3e -->
<!-- agent: ZEN_CLI -->

Quero que traduza todo os conteúdos que abordamos e os arquivos .md criados para o portugues, deixando apenas o nome do arquivo em ingles, mas o conteúdo em portugues.
