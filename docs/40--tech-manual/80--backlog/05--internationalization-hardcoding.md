---
title: Débito · i18n Hardcoding e Standardização
subtitle: 05--internationalization-hardcoding
description: 12+ strings hardcoded em components e composables que devem ser i18n keys — inconsistência de suporte multilingue.
author: Architecture Chapter
status: open
severity: HIGH
effort: 12 hours (5-7 dias)
last_updated: 2026-06-17
---

> 🏠 [Docs](../../../README.md) > [Tech Manual](../../README.md) > [Backlog](README.md) > Internationalization Hardcoding

# 🌐 Débito: i18n Hardcoding e Standardização

> ![Status](https://img.shields.io/badge/Status-Aberto-orange?style=flat-square) · ![Severidade](https://img.shields.io/badge/Severidade-ALTA-red?style=flat-square) · ![Esforço](https://img.shields.io/badge/Esforço-12h-yellow?style=flat-square)

## 🔎 Problema

Textos de UI aparecem hardcoded em Portuguese/English diretamente em componentes, sem usar the i18n system, causando:

- **Inconsistência de tradução**: usuários em PT-BR e ES-ES veem messages diferentes por module
- **Difícil manutenção**: mudar uma mensagem exige encontrar em múltiplas places
- **Sem fallback locale**: se tradução estiver faltando, não há fallback gracioso
- **Duplicação**: mesma mensagem traduzida manualmente em 3+ lugares

### Exemplos Encontrados

```typescript
// ❌ sales/ui/SaleForm.vue
<template>
  <div v-if="errors.length">
    <p>Erro ao salvar venda</p>  <!-- Hardcoded PT -->
  </div>
  <button @click="submit">Enviar</button>  <!-- Hardcoded PT -->
</template>

// ❌ appointments/domain/composables.ts
throw new Error('Horário indisponível para agendamento')

// ❌ patients/ui/PatientCard.vue
<h3>Dados Pessoais</h3>  <!-- Hardcoded PT -->
<span>CPF não informado</span>

// ❌ auth/pages/Login.vue
<h1>Acesso ao Sistema</h1>
<button>Entrar</button>

// ❌ dashboard/composables.ts
console.log('Dashboard carregado com sucesso')  // Not translatable, not user-facing but in logs
```

## 📊 Dados do Débito

| Categoria | Contagem | Módulos | Exemplo |
| :--- | :--- | :--- | :--- |
| **Component labels** | 6+ | sales, appointments, patients, services | `<label>Nome do Paciente</label>` |
| **Error messages** | 4+ | auth, appointments, sales | `'Email inválido'` |
| **Buttons** | 4+ | Multiple | `'Salvar'`, `'Cancelar'` |
| **Modal titles** | 3+ | sales, appointments | `'Confirmar exclusão?'` |
| **Validation msgs** | 3+ | forms | `'Campo obrigatório'` |
| **Status labels** | 2+ | appointments | `'Confirmado'`, `'Cancelado'` |

### Files with Hardcoded Strings

- `resources/js/modules/sales/ui/SaleForm.vue`
- `resources/js/modules/appointments/domain/composables.ts`
- `resources/js/modules/patients/ui/PatientCard.vue`
- `resources/js/modules/auth/pages/Login.vue`
- `resources/js/modules/dashboard/composables.ts`
- `resources/js/Pages/Settings/BusinessSettings.vue`
- 6+ more

## ✅ Definição de Pronto (DoD)

### Phase 1: i18n Infrastructure Audit
- [ ] Confirmar que i18n está configurado (Laravel + Vue side)
- [ ] Verificar locales disponíveis: `config/app.php` → `available_locales`
- [ ] Testar locale switching: `useI18n().locale.value = 'es_ES'` funciona
- [ ] Confirmar que `resources/lang/{locale}/` tem estrutura de chaves

### Phase 2: Create Translation Keys
- [ ] Para cada string hardcoded, criar chave i18n estruturada:
  ```
  // resources/lang/pt_BR/messages.json (ou PHP array)
  {
    "sales": {
      "form": {
        "title": "Nova Venda",
        "save_button": "Salvar Venda",
        "error_required_field": "Campo obrigatório"
      },
      "validation": {
        "min_items": "Vendas devem ter pelo menos 1 item"
      }
    },
    "appointments": {
      "unavailable": "Horário indisponível"
    }
  }
  ```
- [ ] Traduzir para todos locales: pt_BR, es_ES, en_US
- [ ] Validar que não há untranslated keys (erro se `t()` retorna a chave)

### Phase 3: Replace Hardcoded Strings in Components
- [ ] Para cada Vue component, substituir strings:
  ```typescript
  // ❌ Antes
  <h1>Nova Venda</h1>
  <button @click="save">Salvar</button>
  
  // ✅ Depois
  <script setup lang="ts">
  import { useI18n } from 'vue-i18n'
  const { t } = useI18n()
  </script>
  <h1>{{ t('sales.form.title') }}</h1>
  <button @click="save">{{ t('sales.form.save_button') }}</button>
  ```
- [ ] Use `t()` helper everywhere, not `$t` (Vue 3 Composition API style)

### Phase 4: Replace Hardcoded Strings in Composables/Services
- [ ] Para erro messages em composables, usar `Error` + translation later, OR
- [ ] Passar i18n instance e traduziré no ponto de exibição:
  ```typescript
  // ✅ composables/validation.ts
  export const validateAppointment = (appointment: Appointment) => {
    if (!appointment.time) {
      throw new ValidationError('appointments.unavailable')
    }
  }
  
  // ✅ component catches error
  try {
    await validateAppointment(form.value)
  } catch (e) {
    const { t } = useI18n()
    errorMessage.value = t(e.code)  // 'appointments.unavailable'
  }
  ```

### Phase 5: Validation Messages Standardization
- [ ] Zod schemas deve usar i18n keys ao invés de hardcoded messages:
  ```typescript
  const saleSchema = z.object({
    items: z.array(...).min(1, { message: 'sales.validation.min_items' })
  })
  ```
- [ ] Form validation error handling deve traduzir:
  ```typescript
  const errors = await saleSchema.parseAsync(form.value).catch(e => {
    return e.errors.map(err => t(err.message))
  })
  ```

### Phase 6: Testing & Locale Switching
- [ ] E2E test: mudar locale em settings → todas messages atualizam
- [ ] Unit test: componentes com múltiplos locales renderizam correto
- [ ] Fallback test: se chave não existe, erro é lançado (não quebra silenciosamente)

## 🎯 Resultado Esperado

```typescript
// ✅ Component
<script setup lang="ts">
import { useI18n } from 'vue-i18n'
const { t, locale } = useI18n()

const currentLocale = computed(() => locale.value)
</script>

<template>
  <div>
    <h1>{{ t('sales.form.title') }}</h1>
    <form>
      <label>{{ t('sales.form.item_quantity') }}</label>
      <input type="number" />
      <button>{{ t('sales.form.save_button') }}</button>
    </form>
    <p v-if="error">{{ t(`sales.errors.${error}`) }}</p>
  </div>
</template>

// ✅ Composable
export const useSalesForm = () => {
  const { t } = useI18n()
  
  const validateForm = (form: SaleForm) => {
    if (!form.items.length) {
      throw new FormError('sales.validation.min_items')
    }
  }
  
  return { validateForm }
}

// ✅ User in ES_ES sees:
// "Nueva Venta" (from resources/lang/es_ES/messages.json)

// ✅ User in PT_BR sees:
// "Nova Venda" (from resources/lang/pt_BR/messages.json)
```

## 🔗 Recursos

- i18n Setup: [Internationalization](../20--project-architecture-patterns/frontend-patterns/internationalization.md)
- Vue i18n API: [vue-i18n docs](https://vue-i18n.intlify.dev/)
- Translation Management: Best practices in [code organization](../20--project-architecture-patterns/frontend-patterns/code-organization.md)

## 🚫 Por que não foi resolvido agora

1. Exigem decisão de como organizar translation keys (flat vs nested)
2. Precisa de traduções para todos locales suportados (requer português + espanhol fluente)
3. Alguns error messages são in composables/services, precisa refactor strategy
4. Deveria ser feito incrementalmente by module para evitar big merge conflicts

---

> 🔗 **Veja também**: [Type Safety Migration](01--type-safety-migration.md) • [Code Organization](../20--project-architecture-patterns/frontend-patterns/code-organization.md)
