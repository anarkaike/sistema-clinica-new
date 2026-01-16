---
title: "Corrigir Troca de Idiomas no Header"
status: "in_progress"
priority: "high"
created: "2026-01-16 09:54 UTC-03:00"
assigned_to: "AI-GEMINI"
---

# Objetivo

Investigar e corrigir o problema onde a troca de idiomas no header não está afetando o sistema.

## Contexto

O usuário reportou que ao trocar de idiomas usando o seletor no header, o sistema não está refletindo a mudança.

## Análise Inicial

### Componentes Envolvidos

1. **Frontend**:
   - `resources/js/components/layout/HeaderBar.vue` (linha 30) - Contém o `LocaleSwitcher`
   - `resources/js/components/ui/LocaleSwitcher.vue` - Componente de seleção de idioma
   - `resources/js/stores/locale.ts` - Store Pinia para gerenciar o locale
   - `resources/js/app.js` (linhas 164-173) - Inicialização do locale

2. **Backend**:
   - `app/Http/Controllers/LocaleController.php` - Controller que recebe a requisição POST
   - `app/Http/Middleware/LocaleMiddleware.php` - Middleware que define o locale
   - `app/Http/Middleware/HandleInertiaRequests.php` (linha 101) - Compartilha o locale com o frontend

### Possíveis Causas

1. **Problema de Sincronização**: O localStorage pode estar sendo atualizado, mas o i18n não está reagindo à mudança
2. **Ordem de Execução**: A lógica no `app.js` (linha 168) só atualiza se não houver valor salvo no localStorage
3. **Falta de Reatividade**: O watch na store pode não estar disparando corretamente
4. **Problema na Requisição**: A requisição POST pode estar falha ndo silenciosamente

## Plano de Ação

- [x] 1. Adicionar logs detalhados no `LocaleSwitcher.vue` para verificar se a requisição está sendo bem-sucedida
- [ ] 2. Verificar se o i18n está sendo atualizado corretamente após a mudança
- [ ] 3. Testar se o problema é visual (UI não atualiza) ou funcional (locale não muda)
- [ ] 4. Verificar se há erros no console do navegador
- [ ] 5. Corrigir a lógica de sincronização entre localStorage, sessão e i18n
- [ ] 6. Testar a solução em diferentes cenários

## Alterações Realizadas

### 1. Logs Adicionados ao LocaleSwitcher.vue
- ✅ Adicionados logs detalhados na função `onChange`
- ✅ Logs mostram: locale atual, CSRF token, requisição, resposta, atualização da store

### 2. Logs Adicionados à locale.ts Store
- ✅ Adicionados logs detalhados na função `setLocale`
- ✅ Logs mostram: locale antes/depois, localStorage, i18n.global.locale

## Próximos Passos

**AÇÃO NECESSÁRIA DO USUÁRIO:**

Por favor, abra o console do navegador (F12) e tente trocar o idioma no header. 

Depois, copie e cole aqui todos os logs que aparecerem com o prefixo `[LocaleSwitcher]` e `[LocaleStore]`.

Isso nos ajudará a identificar exatamente onde o problema está ocorrendo.
