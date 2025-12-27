---
title: Laravel Sanctum
subtitle: Versão 4.2
description: Sistema de autenticação leve para SPAs e APIs simples.
author: Time Alpha Clinic
status: active
---

> 🍞 **Caminho**: [Home](../../README.md) > [Stack Tecnológica](./README.md) > [Laravel Sanctum]

# 🛠️ Laravel Sanctum

**Gerencia a autenticação da aplicação SPA (Cookie-based) e emissão de API Tokens.**

> 🏷️ **Categoria**: Backend | 🚀 **Versão**: 4.2
>
> ![Status](https://img.shields.io/badge/Status-Em_Uso-success?style=flat-square)
> ![Licença](https://img.shields.io/badge/License-MIT-blue?style=flat-square)

---

## 🌍 Contexto de Mercado & Alternativas

Autenticação é crítica. O Sanctum preenche a lacuna entre a autenticação tradicional de sessão e a complexidade do OAuth2.

### Alternativas Consideradas
*   **Laravel Passport (OAuth2)**: Muito pesado e complexo para nossas necessidades. Não precisamos ser um provedor de identidade para terceiros (ainda).
*   **JWT (tymon/jwt-auth)**: Stateless é bom, mas invalidar tokens JWT é difícil. O Sanctum com Cookies oferece melhor segurança (HttpOnly) contra XSS para o Frontend.

### 🏆 Por que escolhemos Laravel Sanctum?
1.  **SPA Nativo**: Funciona perfeitamente com Inertia.js usando cookies de sessão, sem precisar gerenciar Tokens no LocalStorage (inseguro).
2.  **API Tokens**: Permite gerar tokens simples para integrações externas (ex: Webhooks, Zapier) com o mesmo pacote.
3.  **Simplicidade**: Configuração mínima e zero manutenção.

---

## 🏗️ Implementação no Projeto

O Sanctum protege tanto as rotas `web` (sessão) quanto `api` (tokens).

### 📂 Estrutura de Arquivos

```text
config/sanctum.php  # Configuração
routes/api.php      # Rotas protegidas por auth:sanctum
```

### 🧩 Padrões Adotados
*   **Stateful Domains**: Configurado para aceitar requisições do frontend Vue.js no mesmo domínio.
*   **Personal Access Tokens**: Usado para dar acesso a desenvolvedores ou integrações de terceiros, com escopos (abilities) definidos.

### ⚠️ Desafios & Soluções
> [!NOTE]
> **Desafio**: CSRF Protection em requisições SPA.
> **Solução**: O Sanctum lida automaticamente com o cookie `X-XSRF-TOKEN`, mas precisamos garantir que o Axios no frontend esteja configurado com `withCredentials: true` e `withXSRFToken: true`.

---

## 📚 Recursos & Referências

### 🔗 Links Oficiais
*   [Documentação Oficial](https://laravel.com/docs/12.x/sanctum)

### 📘 Documentação Interna Relacionada
*   [Autorização e Autenticação](../../40--tech-manual/20--project-architecture-patterns/backend-patterns/authorization.md)
