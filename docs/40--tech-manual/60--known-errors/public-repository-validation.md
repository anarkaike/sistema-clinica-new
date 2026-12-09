# Instalação, build e fontes de dados

Status: corrigido em 2026-12-09; verificações de execução registradas no workflow Quality.

## Sintomas e causas

- O Dockerfile copiava uma pasta de biblioteca de agentes removida e ignorava a versão exigida de PHP.
- Dois arquivos de configuração do Vitest definiam ambientes diferentes; o provider de cobertura não correspondia ao pacote instalado.
- O changelog do produto dependia de um workspace privado de agentes.
- A listagem de usuários sem cache retornava `items`, mas seu consumidor esperava `users`.
- O schema de atualização de usuários exigia campos obrigatórios de criação, impedindo alterações parciais.
- Alguns testes usavam mocks anteriores ao contrato atual de notificações ou não inicializavam o container Laravel.

## Correções

A imagem usa PHP 8.4 e instalações pelos lockfiles, sem ignorar requisitos. Os aliases frontend são derivados de uma única configuração de paths. O Vitest usa Happy DOM e V8. Build e sincronização de traduções são comandos independentes.

O changelog usa `resources/changelog.json`; eventos privados de telemetria usam `storage/app/private/telemetry/events`. O contrato sem cache e os schemas de atualização foram alinhados aos consumidores e cobertos por testes de regressão.

## Verificação

```bash
composer validate --strict
php artisan test --env=testing --filter=ChangelogDataTest
npm run type-check
npm test
npm run build
```

Os testes backend completos requerem PostgreSQL exclusivo. A imagem Docker e esses testes são verificados no CI. Navegadores e apresentação visual requerem verificação adicional.

## Dependências que exigem migração

A atualização dentro das faixas compatíveis eliminou os avisos de segurança do Composer e os avisos críticos do npm. Permanecem um aviso alto em Zod 3 e quatro moderados na árvore JavaScript. A integração atual `@vee-validate/zod` exige Zod 3; trocar o schema para Zod 4 requer uma migração conjunta, não um override que viole o contrato do formulário. Os advisories não comprovam exploração no produto.

O TypeScript valida os contratos existentes, mas o modo estrito global permanece desabilitado para o código legado. A migração deve ser incremental, acompanhada pelos testes de cada módulo.

O CI também revelou duas dependências implícitas: o cache de consultas Lada Cache continuava tentando Redis mesmo com `CACHE_STORE=array`, e placeholders de e-mail não escapavam `@` para o compilador de mensagens. O ambiente de testes agora desabilita o cache de consultas explicitamente; os literais usam o escape do Vue I18n. Um teste verifica o placeholder renderizado.

A execução completa do backend identificou contratos antigos nos testes de Evolution API, ausência de factory para documentos e duas falhas do produto: ordenação de memberships por uma coluna inexistente e retorno de array num controller que declara `JsonResponse`. A consulta agora usa `membership_id`, e a resposta é serializada pelo controller. Os testes da integração usam o serviço e DTOs públicos atuais, validam credenciais por clínica e bloqueiam requisições HTTP não simuladas. Os testes de resposta Inertia dispensam o manifest Vite; o build permanece verificado em uma etapa própria.

A visibilidade de documentos agora trata contexto de clínica ausente sem chamar um método que exige ID inteiro, e valores nulos de unidade/clínica não concedem acesso por igualdade. O teste de auditoria registra explicitamente a policy que implementa a auditoria opcional; ativar a flag isoladamente não adiciona logging a policies sem essa integração. A fixture de edição de documento identifica seu proprietário real.
