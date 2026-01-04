- Verifique se o arquivo /docs/80--analyses-wip/npm-test-console-output.md existe
- Se não existe, rode "npm test" e registre a saida em /docs/80--analyses-wip/npm-test-console-output.md

- Verifique se o arquivo /docs/80--analyses-wip/composer-test-console-output.md existe
- Se não existe, rode "composer test" e registre a saida em /docs/80--analyses-wip/composer-test-console-output.md

- Verifique se o arquivo /docs/80--analyses-wip/npm-test-e2e-console-output.md existe
- Se não existe, rode "npm run test:e2e" e registre a saida em /docs/80--analyses-wip/npm-test-e2e-console-output.md

- Para cada teste falhando encontrado em cada um dos três arquivos acima, verifique se existe task: 
    1. Se existir, garanta que tenha todos os erros, no conteudo da task. Se faltar algo, atualize.
    2. Se não existir, crie uma task contendo a saída dos erros do teste. Siga os padrões/protocolos de .ai-doc/data/tasks
