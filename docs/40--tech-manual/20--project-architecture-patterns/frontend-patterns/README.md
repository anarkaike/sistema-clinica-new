# Padrões de Frontend

## 📂 Visão Geral
Diretrizes para o desenvolvimento da interface em Vue.js.

## 🧩 Componentes
*   **Framework UI**: Shadcn UI (baseado em Radix Vue + Tailwind).
*   **Estilo**: Tailwind CSS. Evite CSS puro (`<style>`) a menos que estritamente necessário.
*   **Nomenclatura**: PascalCase (`UserProfile.vue`).

## 🏪 Gerenciamento de Estado
*   **Pinia**: Usado para estado global (Sessão do usuário, Configurações do Business).
*   **Composables**: Lógica reutilizável deve ser extraída para `useFeature.ts`.

## 📡 Comunicação com API
*   **Axios**: Cliente HTTP configurado globalmente com interceptors para auth.
*   **TanStack Query (Vue Query)**: Recomendado para cache de dados server-side e estados de loading/error.

## 🌍 Internacionalização (i18n)
*   Nunca escreva textos hardcoded.
*   Use `$t('feature.key')` nos templates.
*   Arquivos de tradução em `src/locales/`.
