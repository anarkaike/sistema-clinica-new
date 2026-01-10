# Sistema de Densidade de UI

## 📋 Visão Geral

O sistema de densidade de UI permite que usuários controlem o espaçamento e a densidade visual dos elementos da interface em todo o aplicativo. Oferece quatro opções de densidade que podem ser configuradas globalmente ou por página.

## 🎯 Opções de Densidade

### 1. **Compacto** (`compact`)
- Mais informações em menos espaço
- Ideal para usuários que preferem visualizar mais conteúdo simultaneamente
- Grid com `gap-3`, cards menores

### 2. **Normal** (`normal`)
- Equilíbrio entre conteúdo e espaçamento
- Configuração padrão recomendada
- Grid com `gap-4`, espaçamento balanceado

### 3. **Espaçoso** (`spacious`)
- Mais espaço entre elementos
- Ideal para acessibilidade e conforto visual
- Grid com `gap-6`, cards maiores

### 4. **Automático** (`auto`)
- Usa a preferência global do perfil do usuário
- Fallback para `compact` se o perfil também estiver em `auto`
- Permite consistência entre páginas

## 🏗️ Arquitetura

### Store Global (`useDensityStore`)

**Localização:** `resources/js/stores/density.ts`

```typescript
export type DensityFeeling = 'compact' | 'normal' | 'spacious'
export type DensitySetting = DensityFeeling | 'auto'

const useDensityStore = defineStore('density', () => {
  const profileChoice = ref<DensitySetting>('auto')
  const systemDefault = ref<DensityFeeling>('compact')
  const effectiveProfileDensity = computed<DensityFeeling>(() => {
    return profileChoice.value === 'auto' ? systemDefault.value : profileChoice.value
  })
  
  // Persiste em localStorage: 'ui:profile:density'
  // ...
})
```

**Responsabilidades:**
- Gerenciar a preferência global de densidade do perfil
- Resolver `auto` para densidade efetiva
- Persistir escolha em `localStorage`

### Composables

#### `useDensityProvider`

**Localização:** `resources/js/composables/layoutDensity.ts`

Cria um controlador de densidade e o fornece via `provide/inject` para componentes filhos.

```typescript
const controller = useDensityProvider('ui:pageLayoutDensity', 'auto')
// controller.setting: Ref<DensitySetting> - configuração atual
// controller.density: ComputedRef<DensityFeeling> - densidade resolvida
// controller.set(value: DensitySetting) - alterar densidade
// controller.toggle(direction?: 'next' | 'prev') - ciclar opções
```

**Uso em páginas:**
```vue
<script setup>
import { useDensityProvider } from '@composables/layoutDensity'

const controller = useDensityProvider('ui:dashboardLayoutDensity', 'auto')
</script>

<template>
  <AppShell :layoutDensity="controller.density">
    <!-- conteúdo -->
  </AppShell>
</template>
```

#### `useDensityContext`

Consome o controlador de densidade fornecido pelo componente pai.

```typescript
const controller = useDensityContext()
// Usado internamente pelos componentes de UI de densidade
```

#### `useGrid` e `useGridCards`

Helpers para aplicar classes de grid responsivas baseadas na densidade.

```typescript
const { cards, stat, chartPrimary } = useGrid(controller.density)
// cards.mini, cards.max, cards.sm, etc.
```

## 🎨 Componentes de UI

### `DensitySegmentedButtons.vue`

**Localização:** `resources/js/components/ui/density/DensitySegmentedButtons.vue`

Botões segmentados para seleção de densidade. Usado na página de perfil.

```vue
<template>
  <DensitySegmentedButtons />
</template>
```

**Características:**
- Exibe as 4 opções de densidade com ícones
- Destaque visual da opção ativa
- Integração automática com `useDensityContext`

### `DensityPopoverButton.vue`

**Localização:** `resources/js/components/ui/density/DensityPopoverButton.vue`

Botão com popover para seleção de densidade. Usado em páginas gerais.

```vue
<template>
  <DensityPopoverButton />
</template>
```

**Características:**
- Popover com descrições detalhadas de cada opção
- Ícone dinâmico baseado na densidade atual
- Check mark na opção ativa

## 📦 Integração em Páginas

### Página de Perfil (`/profile`)

Usa `DensitySegmentedButtons` para controle visual completo:

```vue
<script setup>
import { useDensityProvider } from '@composables/layoutDensity'
import DensitySegmentedButtons from '@components/ui/density/DensitySegmentedButtons.vue'

const layoutDensity = useDensityProvider('ui:profileLayoutDensity', 'auto')
</script>

<template>
  <AppShell :layoutDensity="layoutDensity.density">
    <Card>
      <p class="text-xs text-neutral-500 mb-3">{{ t('profile.preferences.densityLabel') }}</p>
      <DensitySegmentedButtons />
    </Card>
  </AppShell>
</template>
```

### Outras Páginas (Dashboard, Settings, etc.)

Usa `DensityPopoverButton` no header:

```vue
<script setup>
import { useDensityProvider } from '@composables/layoutDensity'
import DensityPopoverButton from '@components/ui/density/DensityPopoverButton.vue'

const controller = useDensityProvider('ui:dashboardLayoutDensity', 'auto')
</script>

<template>
  <AppShell :layoutDensity="controller.density">
    <template #header-actions>
      <DensityPopoverButton />
    </template>
    <!-- conteúdo -->
  </AppShell>
</template>
```

## 🔧 AppShell

O `AppShell` foi atualizado para suportar as três densidades:

```typescript
// resources/js/components/layout/AppShell.vue
const contentClass = ref({
  compact: { class: 'grid grid-cols-12 gap-3' },
  normal: { class: 'grid grid-cols-12 gap-4' },
  spacious: { class: 'grid grid-cols-12 gap-6' }
})
```

## 🌍 Internacionalização

As traduções estão no namespace `common.density`:

```typescript
// resources/js/i18n/messages/pt-BR.ts
common: {
  density: {
    title: 'Densidade do Layout',
    compact: {
      title: 'Compacto',
      description: 'Mais informações em menos espaço'
    },
    normal: {
      title: 'Normal',
      description: 'Equilíbrio entre conteúdo e espaçamento'
    },
    spacious: {
      title: 'Espaçoso',
      description: 'Mais espaço entre elementos'
    },
    auto: {
      title: 'Automático',
      description: 'Usa a preferência do seu perfil'
    }
  }
}
```

## 💾 Persistência

### Por Página
Cada página persiste sua densidade em `localStorage` com chave única:
- Profile: `ui:profileLayoutDensity`
- Dashboard: `ui:dashboardLayoutDensity`
- Settings: `ui:settingsLayoutDensity`

### Global (Perfil)
A preferência global do perfil é persistida em:
- Chave: `ui:profile:density`
- Usado como fallback quando densidade da página é `auto`

## 🔄 Fluxo de Resolução

1. Página carrega com `useDensityProvider('ui:pageKey', 'auto')`
2. Se densidade da página é `auto`:
   - Busca `effectiveProfileDensity` do store
   - Se perfil é `auto`, usa `systemDefault` ('compact')
3. Densidade resolvida é aplicada ao `AppShell`
4. Grid e componentes ajustam espaçamento automaticamente

## 📝 Exemplos de Uso

### Criar Nova Página com Densidade

```vue
<script setup lang="ts">
import { useDensityProvider, useGrid } from '@composables/layoutDensity'
import DensityPopoverButton from '@components/ui/density/DensityPopoverButton.vue'

const controller = useDensityProvider('ui:myPageLayoutDensity', 'auto')
const grid = useGrid(controller.density)
</script>

<template>
  <AppShell :layoutDensity="controller.density">
    <template #header-actions>
      <DensityPopoverButton />
    </template>
    
    <template #body-content>
      <StatCard :class="grid.cards.mini" title="Métrica 1" :value="100" />
      <StatCard :class="grid.cards.mini" title="Métrica 2" :value="200" />
      <ChartCard :class="grid.cards.max" title="Gráfico Principal" />
    </template>
  </AppShell>
</template>
```

### Usar Densidade em Componente Customizado

```vue
<script setup lang="ts">
import { useDensityContext } from '@composables/layoutDensity'
import { computed } from 'vue'

const controller = useDensityContext()
const padding = computed(() => {
  switch (controller?.density.value) {
    case 'compact': return 'p-2'
    case 'spacious': return 'p-6'
    default: return 'p-4'
  }
})
</script>

<template>
  <div :class="padding">
    <!-- conteúdo -->
  </div>
</template>
```

## ✅ Checklist de Integração

Para adicionar densidade a uma nova página:

- [ ] Importar `useDensityProvider` e `DensityPopoverButton`
- [ ] Criar controller com chave única: `useDensityProvider('ui:myPageKey', 'auto')`
- [ ] Passar densidade para AppShell: `:layoutDensity="controller.density"`
- [ ] Adicionar `<DensityPopoverButton />` no `#header-actions`
- [ ] Usar `useGrid` ou `useGridCards` para classes responsivas
- [ ] Testar as 4 opções de densidade

## 🐛 Troubleshooting

### Densidade não muda
- Verificar se `useDensityProvider` está sendo chamado no componente raiz
- Confirmar que `AppShell` recebe `:layoutDensity="controller.density"`
- Verificar console para erros de inject

### Densidade não persiste
- Verificar se chave do `localStorage` é única por página
- Confirmar que não há conflitos de chave entre páginas

### Auto não funciona
- Verificar se `useDensityStore` está inicializado
- Confirmar que `effectiveProfileDensity` está resolvendo corretamente
- Testar alterando densidade no perfil

## 🚀 Melhorias Futuras

- [ ] Adicionar animações de transição entre densidades
- [ ] Suporte a densidade por breakpoint (mobile vs desktop)
- [ ] Preset de densidade por tipo de usuário (admin, operador, etc.)
- [ ] Analytics de uso de densidade
- [ ] Testes E2E para fluxo completo de densidade

---

**Última atualização:** 2026-01-09  
**Versão:** 1.0.0  
**Autor:** AI-JAY (Neon Synthwave)
