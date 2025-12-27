---
title: Laravel Orion
subtitle: Versão 2.23
description: APIs RESTful rápidas e padronizadas baseadas em Eloquent.
author: Time Alpha Clinic
status: active
---

> 🍞 **Caminho**: [Home](../../README.md) > [Stack Tecnológica](./README.md) > [Laravel Orion]

# 🛠️ Laravel Orion

**Superpoderes para criar APIs RESTful completas com pouquíssimo código.**

> 🏷️ **Categoria**: Backend | 🚀 **Versão**: 2.23
>
> ![Status](https://img.shields.io/badge/Status-Em_Uso-success?style=flat-square)
> ![Licença](https://img.shields.io/badge/License-MIT-blue?style=flat-square)

---

## 🌍 Contexto de Mercado & Alternativas

Escrever CRUDs repetitivos (Index, Show, Create, Update, Delete) é tedioso e propenso a erros. O Orion automatiza isso.

### Alternativas Consideradas
*   **Controllers Manuais**: Total controle, mas muito boilerplate.
*   **Spatie Query Builder**: Ótimo para filtros, mas não resolve o CRUD completo (validação, store, update).
*   **GraphQL**: Poderoso, mas adiciona complexidade desnecessária para nossa equipe e infraestrutura atual.

### 🏆 Por que escolhemos Laravel Orion?
1.  **Produtividade**: Um controller CRUD completo pode ter menos de 10 linhas.
2.  **Padronização**: Garante que todas as APIs tenham os mesmos recursos de filtro, ordenação, busca e inclusão de relacionamentos.
3.  **Segurança**: Integração nativa com Laravel Policies para autorização.

---

## 🏗️ Implementação no Projeto

Usamos o Orion para expor recursos do sistema para o Frontend (via JSON) e para integrações.

### 📂 Estrutura de Arquivos

```text
app/Http/Controllers/Api/
└── PatientController.php  # Extends OrionController
```

### 🧩 Padrões Adotados
*   **Exposed Scopes**: Usamos para permitir filtros complexos seguros no frontend.
*   **Filterable/Sortable**: Definimos whitelist estrita de campos que podem ser filtrados para evitar SQL Injection ou DoS.
*   **Disable Authorization**: Desativamos a auth interna do Orion para usar nossas Policies customizadas via Middleware.

### ⚠️ Desafios & Soluções
> [!NOTE]
> **Desafio**: Customizar lógicas de negócio complexas dentro do fluxo padrão do Orion.
> **Solução**: Uso dos hooks do Orion (`performStore`, `performUpdate`) para injetar lógica de Service Layer antes ou depois da persistência.

---

## 📚 Recursos & Referências

### 🔗 Links Oficiais
*   [Documentação Oficial](https://orion.tailflow.org/)
*   [Repositório GitHub](https://github.com/tailflow/laravel-orion)

### 📘 Documentação Interna Relacionada
*   [Padrão de Controllers](../../40--tech-manual/20--project-architecture-patterns/backend-patterns/controllers.md)
