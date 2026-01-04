# 💚 Scanner: Vue.js Ecosystem

Executar apenas se `vue` for detectado no `package.json`.

## 🎯 Pontos de Análise

### 1. Versão e Estilo
*   Vue 2 ou Vue 3?
*   Options API ou Composition API (`<script setup>`)?
*   Uso de TypeScript?

### 2. Gerenciamento de Estado
*   Pinia (preferencial em Vue 3)?
*   Vuex (legado)?
*   Nenhum (props drilling/composables)?

### 3. Roteamento & Navegação
*   `vue-router` presente?
*   Estrutura de `pages` ou `views`?
*   Uso de Inertia.js (Monólito híbrido)?

### 4. UI Framework
*   Tailwind CSS?
*   Vuetify, Quasar, PrimeVue?
*   Componentes próprios (shadcn-vue, headlessui)?

---

## 📝 Saída Esperada (JSON Fragment)

```json
{
  "vue": {
    "version": "3.3",
    "style": "Composition API",
    "store": "Pinia",
    "router": "Inertia",
    "ui": "Tailwind + Shadcn"
  }
}
```
