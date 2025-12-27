---
title: Laravel
subtitle: Versão 12.0
description: O Framework PHP para Artesãos da Web.
author: Time Alpha Clinic
status: active
---

> 🍞 **Caminho**: [Home](../../README.md) > [Stack Tecnológica](./README.md) > [Laravel]

# 🛠️ Laravel

**Framework web PHP expressivo e elegante, servindo como a espinha dorsal da nossa aplicação.**

> 🏷️ **Categoria**: Backend | 🚀 **Versão**: 12.0
>
> ![Status](https://img.shields.io/badge/Status-Em_Uso-success?style=flat-square)
> ![Licença](https://img.shields.io/badge/License-MIT-blue?style=flat-square)

---

## 🌍 Contexto de Mercado & Alternativas

Laravel é, de longe, o framework PHP mais popular e maduro do mercado, conhecido por sua sintaxe elegante ("Developer Happiness") e ecossistema robusto.

### Alternativas Consideradas
*   **Symfony**: Excelente, mas com curva de aprendizado mais íngreme e configuração mais verbosa. Usamos componentes do Symfony indiretamente via Laravel.
*   **Slim/Lumen**: Microframeworks. Descartados pois precisamos de uma bateria completa de recursos (Auth, Queue, Scheduler) para um sistema SaaS complexo.
*   **Node.js (NestJS/Express)**: Considerado, mas a velocidade de desenvolvimento e a robustez do Eloquent ORM mantiveram o PHP como escolha principal para o Core.

### 🏆 Por que escolhemos Laravel?
1.  **Ecossistema Completo**: Filas, Agendamento, Autenticação e Eventos funcionam "out of the box".
2.  **Eloquent ORM**: A melhor abstração de banco de dados do mercado, facilitando queries complexas e relacionamentos.
3.  **Inertia.js First-Class Support**: A integração nativa com Inertia nos permite construir um Monolito Moderno sem a complexidade de APIs REST separadas.

---

## 🏗️ Implementação no Projeto

Na **Alpha Clinic**, o Laravel não é apenas uma API, é o orquestrador de toda a regra de negócio.

### 📂 Estrutura de Arquivos
Adotamos uma estrutura orientada a domínios dentro do padrão Laravel:

```text
app/
├── Http/
│   ├── Controllers/    # Orquestradores (Inertia Responses)
│   └── Requests/       # Validação de Entrada
├── Models/             # Eloquent Models (Dados)
├── Services/           # Regra de Negócio Pura
└── Policies/           # Autorização e Segurança
```

### 🧩 Padrões Adotados
*   **Service Layer**: Controllers não têm regra de negócio. Tudo é delegado para `App\Services`.
*   **Form Requests**: Validação sempre em classes dedicadas, nunca no Controller.
*   **Resource Classes**: Transformação de dados para JSON/Frontend padronizada.

### ⚠️ Desafios & Soluções
> [!NOTE]
> **Desafio**: Gerenciar múltiplos tenants (clínicas) no mesmo banco de dados.
> **Solução**: Implementação de **Global Scopes** (`TenantOwned`) e Middleware `TenantContext` para garantir isolamento de dados transparente.

---

## � Recursos & Referências

### 🔗 Links Oficiais
*   [Documentação Oficial](https://laravel.com/docs/12.x)
*   [Laravel News](https://laravel-news.com/)

### 📘 Documentação Interna Relacionada
*   [Arquitetura de Controllers](../../40--tech-manual/20--project-architecture-patterns/backend-patterns/controllers.md)
*   [Camada de Serviços](../../40--tech-manual/20--project-architecture-patterns/backend-patterns/services.md)
*   [Multi-Tenancy](../../40--tech-manual/20--project-architecture-patterns/backend-patterns/multi-tenancy.md)
