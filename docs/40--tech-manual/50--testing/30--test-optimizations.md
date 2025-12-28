# Otimizações de Testes Frontend

Este documento descreve as otimizações implementadas para melhorar o desempenho dos testes frontend.

## Configuração do Vitest

As seguintes otimizações foram aplicadas no `vitest.config.ts`:

- **Ambiente**: `happy-dom` para testes mais rápidos
- **Paralelismo**: `threads: true` para execução em paralelo
- **Isolamento**: `isolate: false` para melhor desempenho (cuidado com efeitos colaterais)
- **Cache**: Configurado diretório de cache para builds mais rápidos
- **Cobertura**: Ativada apenas quando necessário com `COVERAGE=true`
- **Watch Mode**: Exclusão de pastas desnecessárias para melhorar o tempo de resposta
- **Timeouts**: Ajustados para evitar falsos positivos

## Scripts Otimizados

Foram adicionados scripts ao `package.json` para diferentes cenários de teste:

- `npm test`: Executa todos os testes com configuração padrão
- `npm run test:watch`: Executa em modo watch
- `npm run test:fast`: Execução rápida sem cobertura e com otimizações
- `npm run test:coverage`: Gera relatório de cobertura
- `npm run test:update`: Atualiza snapshots
- `npm run test:changed`: Executa apenas testes modificados
- `npm run test:modified`: Executa apenas os testes que foram alterados no git
- `npm run test:perf`: Execução otimizada para performance

## Script de Testes Modificados

O script `scripts/test/run-changed-tests.sh` executa apenas os testes que foram modificados desde o último commit, agilizando o desenvolvimento.

### Uso:

```bash
# Executa testes modificados desde o último commit
npm run test:modified

# Executa testes modificados desde um commit específico
./scripts/test/run-changed-tests.sh <commit-hash>
```

## Boas Práticas

1. **Testes Específicos**: Use `it.only` ou `describe.only` durante o desenvolvimento
2. **Mocking**: Crie mocks eficientes para dependências externas
3. **Testes Isolados**: Garanta que os testes não dependam uns dos outros
4. **Dados de Teste**: Use fábricas para criar dados de teste consistentes
5. **Asserções Precisas**: Evite asserções genéricas que podem mascarar problemas

## Solução de Problemas

Se os testes estiverem lentos:

1. Verifique se há mocks desnecessários
2. Reduza o uso de `mount` em favor de `shallowMount`
3. Verifique por operações síncronas desnecessárias
4. Use `--run` para executar testes específicos durante o desenvolvimento
