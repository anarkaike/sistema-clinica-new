# 🔍 Revisão de Testes Legados

> **Status**: ⚠️ Alguns padrões legados encontrados

## 📊 Análise de Padrões

### ✅ Testes Totalmente Refatorados

1. ✅ `services/service-create-modal.spec.ts`
   - Usa `ServicesPage` Page Object
   - Usa `ensureAuthenticated`
   - Usa helpers modernos

2. ✅ `changelog/changelog-switches-isolation.spec.ts`
   - Usa `ChangelogModalPage` Page Object
   - Usa helpers de animação
   - Sem `waitForTimeout` fixos

3. ✅ `auth/register-login-flow.spec.ts`
   - Usa `LoginPage` e `DashboardPage`
   - Usa helpers modernos

4. ✅ `multi-tenant/tenant-switching.spec.ts`
   - Usa `ensureAuthenticated`
   - Usa helpers modernos

### ⚠️ Testes com Padrões Legados

#### `auth/login-register.spec.ts`

**Problemas encontrados:**

1. **Linha 130**: `page.goto('/login')` direto
   - ❌ Deveria usar `navigateTo(page, '/login')` ou `LoginPage.goto()`
   - ✅ Já usa `LoginPage` em outros lugares

2. **Linha 131**: `page.waitForLoadState('networkidle')`
   - ❌ Deveria usar `navigateTo()` que já faz isso

3. **Linha 137**: `page.waitForTimeout(1000)`
   - ❌ Deveria usar `waitForInertiaNavigation()` ou `smallDelay()`

4. **Linha 146**: `page.waitForTimeout(1000)`
   - ❌ Deveria usar `waitForInertiaNavigation()` ou `smallDelay()`

5. **Seletores diretos** (linhas 121-198)
   - ⚠️ Usa `page.locator()` diretamente em vez de Page Objects
   - ⚠️ Não há `RegisterPage` Page Object ainda

## 🎯 Recomendações

### Prioridade Alta

1. **Criar `RegisterPage` Page Object**
   - Encapsular formulário de registro
   - Reduzir código duplicado
   - Melhorar manutenibilidade

2. **Refatorar `login-register.spec.ts`**
   - Substituir `page.goto()` por `navigateTo()`
   - Substituir `page.waitForTimeout()` por helpers
   - Usar `RegisterPage` quando criado

### Prioridade Média

3. **Adicionar mais Page Objects conforme necessário**
   - `RegisterPage` - Formulário de registro
   - Outros conforme surgirem novos testes

## 📝 Checklist de Migração

Para `auth/login-register.spec.ts`:

- [ ] Substituir `page.goto('/login')` por `navigateTo(page, '/login')` ou `LoginPage.goto()`
- [ ] Remover `page.waitForLoadState('networkidle')` (já incluído em `navigateTo()`)
- [ ] Substituir `page.waitForTimeout(1000)` por `waitForInertiaNavigation()` ou `smallDelay()`
- [ ] Criar `RegisterPage` Page Object
- [ ] Refatorar testes de registro para usar `RegisterPage`

---

**Última atualização**: 2025-01-XX

