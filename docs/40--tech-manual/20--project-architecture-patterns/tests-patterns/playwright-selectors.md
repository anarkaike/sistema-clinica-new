---
title: Playwright Selectors
subtitle: Catálogo de Seletores Data-CY
description: Lista de seletores estáveis (`data-cy`) para automação de testes E2E.
author: Sistema Clínica Team
status: active
---

> 🍞 **Caminho**: [Home](../../../../README.md) > [Tech Manual](../../README.md) > [Arquitetura](../README.md) > [Test Patterns](README.md) > Playwright Selectors

# 🎯 Seletores data-cy para Testes E2E

![Status](https://img.shields.io/badge/Status-Active-brightgreen)

> 📚 **Índice da Documentação**: Veja [Índice da Documentação](../../../../README.md) para navegar por toda a documentação do sistema.

> 🔗 **Documentação Relacionada**: 
> - [Padrões de Testes E2E (Playwright)](playwright.md)
> - [Exemplos de Testes Playwright](playwright-examples.md)

Este documento lista todos os seletores `data-cy` implementados para facilitar os testes E2E com Playwright.

## Formulário de Login

**Arquivo:** `resources/js/modules/auth/ui/LoginForm.vue`

- `data-cy="login-email"` - Campo de email
- `data-cy="login-password"` - Campo de senha
- `data-cy="login-submit"` - Botão de login
- `data-cy="login-forgot-password"` - Link "Esqueci a senha"
- `data-cy="login-register-link"` - Link para página de registro

## Formulário de Registro

**Arquivo:** `resources/js/modules/auth/ui/RegisterForm.vue`

- `data-cy="register-form"` - Formulário completo de registro
- `data-cy="register-business-name"` - Campo nome do business
- `data-cy="register-market-vertical"` - Select de market vertical
- `data-cy="register-user-name"` - Campo nome do usuário
- `data-cy="register-user-email"` - Campo email do usuário
- `data-cy="register-password"` - Campo senha
- `data-cy="register-password-confirmation"` - Campo confirmação de senha
- `data-cy="register-submit"` - Botão de registro
- `data-cy="register-back-to-login"` - Link voltar para login

## Menu de Usuário e Logout

**Arquivo:** `resources/js/components/ui/AvatarMenu.vue`

- `data-cy="user-menu-button"` - Botão que abre o menu do usuário
- `data-cy="user-menu-logout"` - Botão de logout dentro do menu

**Arquivo:** `resources/js/components/layout/Sidebar.vue`

- `data-cy="sidebar-logout"` - Botão de logout na sidebar

## Como Usar nos Testes

### Exemplo de uso no Playwright:

```typescript
// Preencher formulário de login
const emailField = page.locator('[data-cy="login-email"] input');
await emailField.fill('user@example.com');

const passwordField = page.locator('[data-cy="login-password"] input');
await passwordField.fill('password123');

const loginButton = page.locator('[data-cy="login-submit"]');
await loginButton.click();
```

### Exemplo de uso no formulário de registro:

```typescript
// Preencher formulário de registro
const businessNameField = page.locator('[data-cy="register-business-name"] input');
await businessNameField.fill('Minha Clínica');

const emailField = page.locator('[data-cy="register-user-email"] input');
await emailField.fill('user@example.com');

const submitButton = page.locator('[data-cy="register-submit"]');
await submitButton.click();
```

## Notas Importantes

1. **Select do Market Vertical**: O seletor `data-cy="register-market-vertical"` é aplicado em múltiplos elementos. Use um seletor mais específico:
   ```typescript
   const marketVerticalSelector = page.locator('[data-cy="register-market-vertical"] .ant-select-selector').first();
   ```

2. **Propagação de Atributos**: Os atributos `data-cy` são propagados automaticamente através dos componentes `FormField` e `GlobalButton`.

3. **Build Necessário**: Após adicionar novos seletores `data-cy`, é necessário executar `npm run build` para que as mudanças sejam refletidas nos testes.

## Testes Implementados

- `tests/playwright/auth/login-register.spec.ts` - Testes de login e registro usando `data-cy`
- `tests/playwright/auth/register-login-flow.spec.ts` - Teste completo de fluxo (cadastro → login → logout → login)
