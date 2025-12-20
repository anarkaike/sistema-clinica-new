# Testes E2E com Playwright

Este diretório contém os testes end-to-end (E2E) do sistema usando Playwright.

## 📋 Estrutura

```
tests/playwright/
├── README.md                    # Este arquivo
├── auth.setup.ts               # Setup de autenticação (executa primeiro)
├── auth/
│   └── login-register.spec.ts   # Testes de login e registro
├── utils/
│   ├── auth.ts                 # Helpers de autenticação
│   └── laravel-helpers.ts      # Helpers para integração com Laravel
└── .auth/
    └── user.json               # Estado de autenticação persistido (gerado automaticamente)
```

## 🚀 Como Usar

### Pré-requisitos

1. **Servidor Laravel rodando**: A aplicação deve estar rodando em `http://localhost:8000` (ou configure `PLAYWRIGHT_BASE_URL`)

2. **Usuário de teste**: Crie um usuário de teste no banco de dados ou configure as variáveis de ambiente:
   ```bash
   export E2E_TEST_EMAIL=test@example.com
   export E2E_TEST_PASSWORD=password123
   ```

### Executar Testes

```bash
# Executar todos os testes E2E
npm run test:e2e

# Executar com interface visual (recomendado para desenvolvimento)
npm run test:e2e:ui

# Executar em modo headed (ver o navegador)
npm run test:e2e:headed

# Executar em modo debug
npm run test:e2e:debug

# Ver relatório HTML após execução
npm run test:e2e:report
```

## 🔧 Configuração

### Variáveis de Ambiente

Você pode configurar as seguintes variáveis de ambiente:

- `PLAYWRIGHT_BASE_URL`: URL base da aplicação (padrão: `http://localhost:8000`)
- `E2E_TEST_EMAIL`: Email do usuário de teste para autenticação
- `E2E_TEST_PASSWORD`: Senha do usuário de teste

### Configuração do Playwright

A configuração principal está em `playwright.config.ts` na raiz do projeto.

## 📝 Escrevendo Novos Testes

### Exemplo Básico

```typescript
import { test, expect } from '@playwright/test';

test.describe('Minha Funcionalidade', () => {
  test('deve fazer algo', async ({ page }) => {
    await page.goto('/minha-rota');
    
    // Interagir com elementos
    await page.fill('input[name="campo"]', 'valor');
    await page.click('button[type="submit"]');
    
    // Verificar resultado
    await expect(page.locator('.sucesso')).toBeVisible();
  });
});
```

### Usando Autenticação Persistida

Os testes automaticamente usam a sessão de autenticação criada no `auth.setup.ts`:

```typescript
test('deve acessar página protegida', async ({ page }) => {
  // A autenticação já está configurada automaticamente
  await page.goto('/dashboard');
  
  // Verificar que está autenticado
  expect(page.url()).toContain('/dashboard');
});
```

### Manipulando Banco de Dados

Use os helpers do Laravel para manipular dados:

```typescript
import { refreshDatabase, seedDatabase, cleanupTestData } from './utils/laravel-helpers';

test.beforeEach(async () => {
  // Limpar dados de teste anteriores
  cleanupTestData('users', "email LIKE 'test-%'");
});

test('deve criar registro', async ({ page }) => {
  // O teste pode criar dados reais no banco
  // ...
});
```

## 🎯 Funcionalidades Principais

### Reutilização de Sessão

O Playwright persiste o estado de autenticação em `tests/playwright/.auth/user.json`, permitindo que todos os testes reutilizem a mesma sessão de login.

### Manipulação de Dados Reais

Os testes podem manipular dados reais do banco de dados usando os helpers do Laravel (`artisan`, `refreshDatabase`, etc.).

### Navegação Real

Os testes simulam navegação real do usuário, incluindo:
- Navegação entre páginas
- Preenchimento de formulários
- Cliques em botões
- Aguardar carregamentos assíncronos (Inertia.js)

## 🔍 Debugging

### Modo Debug

```bash
npm run test:e2e:debug
```

Isso abre o Playwright Inspector, permitindo:
- Ver o estado da página em cada passo
- Executar comandos manualmente
- Inspecionar elementos
- Ver logs do console

### Screenshots e Vídeos

Screenshots e vídeos são capturados automaticamente em caso de falha e salvos em `test-results/`.

### Logs

Para ver logs detalhados:

```bash
DEBUG=pw:api npm run test:e2e
```

## 📊 Relatórios

Após executar os testes, você pode ver um relatório HTML completo:

```bash
npm run test:e2e:report
```

O relatório inclui:
- Status de cada teste
- Screenshots de falhas
- Vídeos de execução
- Timeline de eventos
- Logs do console

## ⚠️ Importante

1. **Banco de Dados**: Os testes podem manipular dados reais. Certifique-se de usar um ambiente de teste separado ou limpar dados após os testes.

2. **Servidor Rodando**: Sempre certifique-se de que o servidor Laravel está rodando antes de executar os testes.

3. **Dados de Teste**: Crie usuários e dados de teste apropriados antes de executar os testes.

4. **Isolamento**: Cada teste deve ser independente e não depender da ordem de execução.

## 🐛 Troubleshooting

### Erro: "Cannot find module '@playwright/test'"

```bash
npm install -D @playwright/test
npx playwright install chromium
```

### Erro: "Navigation timeout"

Verifique se o servidor Laravel está rodando e acessível na URL configurada.

### Erro: "Element not found"

Os seletores podem mudar com atualizações da UI. Use o Playwright Inspector para encontrar os seletores corretos:

```bash
npm run test:e2e:debug
```

### Autenticação não funciona

Verifique se o usuário de teste existe no banco de dados e se as credenciais estão corretas nas variáveis de ambiente.

