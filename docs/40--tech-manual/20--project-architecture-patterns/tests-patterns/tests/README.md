# Documentação de Testes Automatizados

Este diretório contém a documentação detalhada dos testes automatizados do sistema.
O objetivo é fornecer uma visão clara do que está coberto por testes, facilitando a manutenção e a identificação de lacunas.

## Estrutura de Arquivos

Os arquivos de documentação devem seguir a seguinte convenção de nomenclatura:

- `phpunit-{NomeDoArquivoDeTeste}.md`: Para testes de backend (PHPUnit).
- `vitest-{NomeDoArquivoDeTeste}.md`: Para testes de frontend (Vitest).
- `playwright-{NomeDoArquivoDeTeste}.md`: Para testes E2E (Playwright).

Exemplo: `phpunit-UserControllerCreateTest.md` documenta o arquivo `tests/Feature/Api/UserControllerCreateTest.php`.

## Template

Utilize o template oficial **[Teste Automatizado](../../../../../node_modules/ai-agent-ide-context-sync/modules/templates/assets/tmp--global--doc-test-case.md)** (`tmp--global--doc-test-case.md`) como base para criar novas documentações.

## Como Contribuir

1. Ao criar um novo teste automatizado, crie o arquivo de documentação correspondente aqui.
2. Liste os cenários de teste cobertos (Test Cases).
3. Atualize a documentação da página/funcionalidade correspondente (ex: `users-page.md`) linkando para o novo arquivo de teste.
