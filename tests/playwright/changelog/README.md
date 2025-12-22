# Testes de Changelog - Isolamento de Switches

Este diretório contém testes E2E para validar o isolamento dos switches no modal de changelog.

## Teste: `changelog-switches-isolation.spec.ts`

Este teste valida que quando um switch é clicado em uma versão específica do changelog, apenas essa versão é atualizada, não todas as versões.

### Funcionalidades Testadas

1. **Isolamento do switch "Visto"**: Valida que apenas a versão clicada tem seu switch "Visto" atualizado
2. **Isolamento do switch "Testado"**: Valida que apenas a versão clicada tem seu switch "Testado" atualizado
3. **Isolamento do switch "Lido"**: Valida que apenas a versão clicada tem seu switch "Lido" atualizado

### Como Executar

#### Opção 1: Usando sessão persistente do Chrome (Recomendado)

O teste usa `launchPersistentContext` para reutilizar a sessão do Chrome. Isso significa que você pode fazer login manualmente no Chrome e o teste usará essa mesma sessão.

```bash
# Executar apenas este teste
npx playwright test tests/playwright/changelog/changelog-switches-isolation.spec.ts

# Executar em modo UI (recomendado para debug)
npx playwright test tests/playwright/changelog/changelog-switches-isolation.spec.ts --ui

# Executar em modo headed (ver o navegador)
npx playwright test tests/playwright/changelog/changelog-switches-isolation.spec.ts --headed

# Executar e manter o navegador aberto após o teste (útil para debug)
npm run test:changelog:keep-open

# Executar em modo debug (pausa em breakpoints e mantém navegador aberto)
npm run test:changelog:debug
```

#### Opção 2: Usando variável de ambiente para diretório de dados do usuário

Se você quiser usar um diretório específico do Chrome:

```bash
CHROME_USER_DATA_DIR=/path/to/chrome/user/data npx playwright test tests/playwright/changelog/changelog-switches-isolation.spec.ts
```

### Pré-requisitos

1. **Ter pelo menos 2 versões no changelog**: O teste precisa de múltiplas versões para validar o isolamento
2. **Ter usuários demo criados**: Execute as seeds para criar os usuários demo (ou use usuários existentes)
3. **Servidor rodando**: Certifique-se de que o servidor Laravel está rodando em `http://localhost:8000` (ou configure `PLAYWRIGHT_BASE_URL`)

### Credenciais do Ambiente Demo

O teste usa automaticamente as credenciais do ambiente demo definidas em `UsersDemoSeeder`:

- **Senha padrão**: `Demo@123`
- **Emails**: `demo.{role-slug}@demo.teste`

**Usuários disponíveis:**
- `demo.admin@demo.teste` - Admin
- `demo.admin-saas@demo.teste` - Admin SaaS
- `demo.receptionist@demo.teste` - Recepcionista
- `demo.marketing@demo.teste` - Marketing
- `demo.stock-control@demo.teste` - Almoxarifado
- `demo.purchase-control@demo.teste` - Compras
- `demo.professional@demo.teste` - Profissional
- `demo.financial@demo.teste` - Financeiro
- `demo.patient@demo.teste` - Paciente
- `demo.supplier@demo.teste` - Fornecedor

**Todos usam a mesma senha**: `Demo@123`

### Selecionar Usuário para Teste

Você pode escolher qual usuário usar definindo a variável de ambiente `E2E_TEST_USER_ROLE`:

```bash
# Usar usuário admin (padrão)
npm run test:changelog:ui

# Usar usuário recepcionista
E2E_TEST_USER_ROLE=receptionist npm run test:changelog:ui

# Usar usuário profissional
E2E_TEST_USER_ROLE=professional npm run test:changelog:ui
```

### Configuração

Você pode configurar a URL base do servidor usando a variável de ambiente:

```bash
PLAYWRIGHT_BASE_URL=http://localhost:8000 npx playwright test tests/playwright/changelog/changelog-switches-isolation.spec.ts
```

### Como Funciona

1. O teste verifica se você está autenticado
2. Se não estiver, faz login automaticamente usando as credenciais do ambiente demo
3. Abre o modal de changelog via URL (`/dashboard?changelog=open`)
4. Encontra todas as versões exibidas no modal
5. Captura o estado inicial de todos os switches "Visto" de todas as versões
6. Clica no switch "Visto" da primeira versão
7. Aguarda a atualização (2 segundos)
8. Valida que:
   - O switch clicado mudou de estado
   - Os switches das outras versões **NÃO** mudaram de estado

### Screenshots em Caso de Erro

Se o teste falhar, um screenshot será salvo em `tests/playwright/screenshots/` com o nome:
- `changelog-switch-error-{timestamp}.png`
- `changelog-tested-switch-error-{timestamp}.png`
- `changelog-readed-switch-error-{timestamp}.png`

### Debug

Para debugar o teste, você tem várias opções:

#### 1. Modo UI (Recomendado)
```bash
npm run test:changelog:ui
```
Isso abrirá uma interface gráfica onde você pode:
- Ver o teste em execução
- Pausar em pontos específicos
- Inspecionar o DOM
- Ver logs do console

#### 2. Manter Navegador Aberto
```bash
npm run test:changelog:keep-open
```
O navegador permanecerá aberto após o teste terminar, permitindo que você:
- Inspecione o estado final da página
- Teste interações manuais
- Verifique o console do navegador
- Feche manualmente quando terminar (ou pressione Ctrl+C no terminal)

#### 3. Modo Debug (Breakpoints)
```bash
npm run test:changelog:debug
```
Isso abre o Playwright Inspector onde você pode:
- Adicionar breakpoints
- Executar passo a passo
- Inspecionar variáveis
- Ver o estado do DOM em cada passo

### Notas Importantes

- O teste usa `headless: false` por padrão para que você possa ver o que está acontecendo
- O teste faz login automaticamente se você não estiver autenticado, usando as credenciais do ambiente demo
- O teste precisa de pelo menos 2 versões no changelog. Se houver menos, ele será pulado
- O teste usa seletores flexíveis para encontrar os switches, tentando múltiplas abordagens
- As credenciais são definidas no código do teste e correspondem às credenciais criadas pelo `UsersDemoSeeder`

