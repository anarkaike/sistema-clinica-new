---
title: Débito · Duplicação de Componentes (Cards)
subtitle: 07--component-duplication
description: 3 componentes Card duplicados com pequenas variações — consolidar em um componente com configuração.
author: Architecture Chapter
status: open
severity: MEDIUM
effort: 8 hours (3-4 dias)
last_updated: 2026-06-17
---

> 🏠 [Docs](../../../README.md) > [Tech Manual](../../README.md) > [Backlog](README.md) > Component Duplication

# 🎨 Débito: Duplicação de Componentes (Cards)

> ![Status](https://img.shields.io/badge/Status-Aberto-orange?style=flat-square) · ![Severidade](https://img.shields.io/badge/Severidade-MÉDIA-yellow?style=flat-square) · ![Esforço](https://img.shields.io/badge/Esforço-8h-yellow?style=flat-square)

## 🔎 Problema

Três variações quase-idênticas de componente Card existem, cada um com pequenas customizations que poderiam ser **props configuráveis**:

### Componentes Duplicados

| Componente | Path | Linhas | Diferenças | Status |
| :--- | :--- | :--- | :--- | :--- |
| SaleCard | `modules/sales/ui/components/SaleCard.vue` | 95 | Layout, icons |
| AppointmentCard | `modules/appointments/ui/AppointmentCard.vue` | 92 | Data format, colors |
| PatientCard | `modules/patients/ui/PatientCard.vue` | 88 | Profile photo, badges |

### Código Duplicado

```vue
<!-- ❌ SaleCard.vue -->
<template>
  <div class="bg-white border rounded-lg p-4 shadow-sm">
    <div class="flex justify-between items-start">
      <div>
        <h3 class="font-semibold text-lg">{{ sale.id }}</h3>
        <p class="text-gray-500 text-sm">{{ formatDate(sale.date) }}</p>
      </div>
      <span class="px-2 py-1 rounded text-xs font-medium"
        :class="statusColor(sale.status)">
        {{ sale.status }}
      </span>
    </div>
    <p class="mt-2 text-gray-700">{{ sale.total }}</p>
  </div>
</template>

<!-- ❌ AppointmentCard.vue (nearly identical) -->
<template>
  <div class="bg-white border rounded-lg p-4 shadow-sm">
    <div class="flex justify-between items-start">
      <div>
        <h3 class="font-semibold text-lg">{{ appointment.id }}</h3>
        <p class="text-gray-500 text-sm">{{ formatTime(appointment.time) }}</p>
      </div>
      <span class="px-2 py-1 rounded text-xs font-medium"
        :class="appointmentStatusColor(appointment.status)">
        {{ appointment.status }}
      </span>
    </div>
    <p class="mt-2 text-gray-700">{{ appointment.patient }}</p>
  </div>
</template>

<!-- ❌ PatientCard.vue (same structure, different data) -->
<template>
  <div class="bg-white border rounded-lg p-4 shadow-sm">
    <div class="flex justify-between items-start">
      <div>
        <h3 class="font-semibold text-lg">{{ patient.name }}</h3>
        <p class="text-gray-500 text-sm">{{ patient.email }}</p>
      </div>
      <img :src="patient.photo" class="w-8 h-8 rounded-full" />
    </div>
    <p class="mt-2 text-gray-700">{{ patient.phone }}</p>
  </div>
</template>
```

## ✅ Definição de Pronto (DoD)

### Phase 1: Analyze Differences
- [ ] Compare all 3 cards linha por linha
- [ ] Documentar:
  - CSS classes idênticas
  - Props diferentes (data fields)
  - Event handlers diferentes
  - Conditional renderings (icons, badges, etc)

### Phase 2: Design Generic Card Component
- [ ] Criar `components/ui/Card.vue` com props flexíveis:
  ```typescript
  interface CardProps {
    // Data
    title: string
    subtitle?: string
    metadata?: Record<string, string | number>
    
    // Status/Badge
    status?: string
    statusVariant?: 'success' | 'warning' | 'danger' | 'info'
    
    // Appearance
    variant?: 'default' | 'compact' | 'elevated'
    avatar?: string
    avatarAlt?: string
    
    // Actions
    clickable?: boolean
    onCardClick?: () => void
  }
  ```

### Phase 3: Implement Reusable Card
- [ ] Criar `components/shared/DataCard.vue`:
  ```vue
  <script setup lang="ts">
  interface Props {
    title: string
    subtitle?: string
    status?: string
    statusVariant?: 'success' | 'warning' | 'danger'
    metadata?: { label: string; value: string }[]
    avatar?: string
    onAction?: () => void
  }
  
  defineProps<Props>()
  </script>
  
  <template>
    <div class="bg-white border rounded-lg p-4 shadow-sm cursor-pointer hover:shadow-md transition"
      @click="onAction">
      
      <div class="flex justify-between items-start">
        <div class="flex-1">
          <h3 class="font-semibold text-lg">{{ title }}</h3>
          <p v-if="subtitle" class="text-gray-500 text-sm">{{ subtitle }}</p>
        </div>
        <div class="flex items-center gap-2">
          <img v-if="avatar" :src="avatar" class="w-8 h-8 rounded-full" />
          <span v-if="status" class="px-2 py-1 rounded text-xs font-medium"
            :class="statusClass(statusVariant)">
            {{ status }}
          </span>
        </div>
      </div>
      
      <div v-if="metadata" class="mt-3 space-y-1">
        <p v-for="item in metadata" :key="item.label" class="text-sm text-gray-700">
          <span class="text-gray-500">{{ item.label }}:</span> {{ item.value }}
        </p>
      </div>
      
      <slot name="footer" />
    </div>
  </template>
  ```

### Phase 4: Refactor Existing Cards
- [ ] Deletar `SaleCard.vue`, `AppointmentCard.vue`, `PatientCard.vue`
- [ ] Usar `DataCard` com props:
  ```vue
  <!-- ✅ SaleCard (now using DataCard) -->
  <script setup lang="ts">
  interface Props {
    sale: Sale
  }
  const props = defineProps<Props>()
  
  const metadata = computed(() => [
    { label: 'Date', value: formatDate(props.sale.date) },
    { label: 'Total', value: formatCurrency(props.sale.total) },
  ])
  </script>
  
  <template>
    <DataCard
      :title="`Sale #${sale.id}`"
      :status="sale.status"
      :metadata="metadata"
      @card-click="$router.push(`/sales/${sale.id}`)"
    />
  </template>
  ```

### Phase 5: Testing & Migration
- [ ] Visual regression testing (screenshot compare)
- [ ] Confirm all 3 modules work with new `DataCard`
- [ ] E2E tests: click, navigation, status display
- [ ] Zero changes to user experience

## 🎯 Resultado Esperado

```
components/
├── shared/
│   └── DataCard.vue  ← reusable, configurable
└── modules/
    ├── sales/
    │   └── ui/components/SaleCard.vue  ← wrapper around DataCard
    ├── appointments/
    │   └── ui/AppointmentCard.vue  ← wrapper around DataCard
    └── patients/
        └── ui/PatientCard.vue  ← wrapper around DataCard
```

## 🔗 Recursos

- Component Library Patterns: [Reusable Components](../20--project-architecture-patterns/frontend-patterns/component-patterns.md)
- Tailwind Component Variants: [Headless UI](https://headlessui.com)

---

> 🔗 **Veja também**: [Module Structure](03--module-structure-completion.md)
