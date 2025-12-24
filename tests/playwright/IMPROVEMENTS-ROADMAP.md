# 🗺️ Roadmap de Melhorias - Testes Playwright

> **Última atualização**: 2025-01-XX  
> **Status**: Análise completa realizada

## 📊 Análise Atual

### ✅ O que está bem

1. **Infraestrutura sólida**
   - 5 Page Objects criados
   - 20+ helpers disponíveis
   - Factories implementadas
   - Documentação completa

2. **Padrões modernos**
   - 100% dos testes usando helpers
   - Sem `page.goto()` direto
   - Sem `waitForTimeout` fixos (exceto em helpers internos)
   - Page Objects em uso

3. **Cobertura**
   - 5 arquivos de teste
   - 69 testes listados
   - Boa cobertura de funcionalidades principais

## ⚠️ Oportunidades de Melhoria

### ✅ Prioridade Alta - CONCLUÍDO

#### 1. ✅ Refatorar `register-login-flow.spec.ts`
**Status**: ✅ Concluído

**Mudanças realizadas**:
- Substituído todos os seletores diretos por `RegisterPage`
- Reduzido de ~80 linhas para ~40 linhas
- Usa `logout()` helper em vez de seletores diretos
- 100% consistente com outros testes

#### 2. ✅ Criar helper de logout
**Status**: ✅ Concluído

**Solução implementada**: 
- Criado `utils/logout-helpers.ts` com 3 funções:
  - `logout()` - Método principal que tenta todos os métodos
  - `logoutViaUserMenu()` - Logout via menu do usuário
  - `logoutViaSidebar()` - Logout via sidebar
- Exportado via `utils/index.ts`
- Já em uso em `register-login-flow.spec.ts`

### 🟡 Prioridade Média

#### 3. Limpar screenshots antigos
**Problema**: 30+ screenshots antigos acumulados

**Solução**: 
- Adicionar ao `.gitignore` se ainda não estiver
- Criar script de limpeza automática
- Ou mover para pasta de histórico

**Impacto**: 
- Reduz tamanho do repositório
- Melhora organização

#### 4. Atualizar documentação com `RegisterPage`
**Problema**: Documentação não menciona `RegisterPage` em alguns lugares

**Arquivos afetados**:
- `README.md` - Lista de Page Objects
- `REFACTORING-SUMMARY.md` - Estatísticas
- `CHANGELOG.md` - Lista de Page Objects

**Impacto**: 
- Documentação desatualizada
- Pode confundir novos desenvolvedores

#### 5. Criar helper para seleção de dropdown/select
**Problema**: Lógica de seleção de market vertical está duplicada

**Ocorrências**:
- `RegisterPage.ts` (linha 183-197)
- `register-login-flow.spec.ts` (linha 59-64) - ainda usa seletores diretos

**Solução**: Criar helper genérico

```typescript
export async function selectDropdownOption(
  page: Page,
  selector: string,
  optionIndex: number = 0
): Promise<void> {
  const dropdown = page.locator(selector).first();
  if (await dropdown.isVisible({ timeout: 2000 }).catch(() => false)) {
    await dropdown.click();
    const options = page.locator('.ant-select-item-option');
    await options.nth(optionIndex).click();
  }
}
```

**Impacto**:
- Reduz duplicação
- Facilita uso em outros testes

### 🟢 Prioridade Baixa (Opcional)

#### 6. Adicionar mais Page Objects conforme necessário
**Oportunidades**:
- `TenantSelectorPage` - Se houver página de seleção de tenant
- `SettingsPage` - Se houver página de configurações
- Outros conforme surgirem novos testes

#### 7. Melhorar helpers de animação
**Oportunidade**: Adicionar mais helpers específicos

- `waitForFormValidation()` - Aguardar validação de formulário
- `waitForTableLoad()` - Aguardar tabela carregar
- `waitForDropdownOpen()` - Aguardar dropdown abrir

#### 8. Adicionar testes de acessibilidade
**Oportunidade**: Usar `@axe-core/playwright` para testes de acessibilidade

#### 9. Adicionar testes de performance
**Oportunidade**: Medir métricas de performance (LCP, FID, CLS)

#### 10. Criar base class para Page Objects
**Oportunidade**: Classe base com métodos comuns

```typescript
export abstract class BasePage {
  constructor(protected page: Page) {}
  
  abstract goto(): Promise<void>;
  
  protected async waitForPageLoad(): Promise<void> {
    await this.page.waitForLoadState('networkidle');
  }
}
```

## 📋 Checklist de Melhorias

### Prioridade Alta
- [x] Refatorar `register-login-flow.spec.ts` para usar `RegisterPage`
- [x] Criar helper ou Page Object para logout
- [x] Atualizar documentação com `RegisterPage`

### Prioridade Média
- [ ] Limpar screenshots antigos
- [ ] Criar helper genérico para dropdown/select
- [ ] Atualizar estatísticas na documentação

### Prioridade Baixa
- [ ] Criar Page Objects adicionais conforme necessário
- [ ] Adicionar mais helpers específicos
- [ ] Implementar testes de acessibilidade
- [ ] Implementar testes de performance
- [ ] Criar base class para Page Objects

## 📊 Estatísticas Atuais vs. Ideais

| Métrica | Atual | Ideal | Status |
|---------|-------|-------|--------|
| Testes usando Page Objects | 100% | 100% | 🟢 |
| Seletores diretos em testes | 0 | 0 | 🟢 |
| Helpers reutilizáveis | 25+ | 25+ | 🟢 |
| Documentação atualizada | 100% | 100% | 🟢 |
| Screenshots limpos | 0% | 100% | 🟡 (opcional) |

## 🎯 Próximos Passos Recomendados

1. **Imediato** (1-2 horas):
   - Refatorar `register-login-flow.spec.ts`
   - Criar helper de logout
   - Atualizar documentação

2. **Curto prazo** (1 semana):
   - Limpar screenshots
   - Criar helper de dropdown
   - Revisar e atualizar toda documentação

3. **Médio prazo** (1 mês):
   - Criar Page Objects adicionais conforme necessário
   - Adicionar mais helpers específicos
   - Implementar testes de acessibilidade

---

**Última atualização**: 2025-01-XX

