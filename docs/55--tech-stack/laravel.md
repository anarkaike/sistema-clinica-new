---
title: Laravel
subtitle: Versão 12.0
description: Framework PHP expressivo que orquestra toda a regra de negócio da Alpha Clinic.
author: Time Alpha Clinic
status: in_use
---

> 🍞 **Caminho**: [Home](../../README.md) > [Stack Tecnológica](./README.md) > [Laravel]

# 🛠️ Laravel

**Framework web PHP moderno usado como núcleo do monolito Inertia.**

> 🏷️ **Categoria**: backend | 🚀 **Versão**: 12.0
>
> ![Status](https://img.shields.io/badge/Status-Em_Uso-blue?style=flat-square)
> ![Licença](https://img.shields.io/badge/Licen%C3%A7a-MIT-blue?style=flat-square)

> 📄 _Gerado automaticamente a partir de `.ai-workspace/memory/tech-stack-items.json`._

---

## 🌍 Contexto de Mercado & Alternativas

Laravel é o framework PHP mais popular, com ecossistema robusto e foco em produtividade.

### Alternativas Consideradas
* **Symfony**: Excelente, porém com curva de aprendizado maior e boilerplate verboso.
* **Slim / Lumen**: Microframeworks sem os recursos completos necessários para o SaaS.
* **Node.js (NestJS/Express)**: Considerado, mas Eloquent e a produtividade do ecossistema PHP venceram.

### 🏆 Por que escolhemos Laravel?
* Ecossistema completo com filas, agendamento, autenticação e eventos
* ORM Eloquent para consultas complexas e modelagem rica
* Integração first-class com Inertia, permitindo monolito moderno

---

## 🏗️ Implementação no Projeto



### 📂 Estrutura de Arquivos

```text
app/
├── Http/ (Controllers + Requests)
├── Models/
├── Services/
└── Policies/
```

### 🧩 Padrões Adotados
* Service Layer: Controllers delegam toda a regra para classes em App\Services
* Form Requests para validação dedicada
* Resource Classes para padronizar payloads

### ⚠️ Desafios & Soluções
> [!NOTE]
> **Desafio**: Gerenciar múltiplos tenants no mesmo banco.
>
> **Solução**: Global scopes TenantOwned + middleware TenantContext garantem isolamento.

---

## 📚 Recursos & Referências

### 🔗 Links Oficiais
* [Documentação](https://laravel.com/docs/12.x)
* [Laravel News](https://laravel-news.com/)

### 📘 Documentação Interna Relacionada
* [Arquitetura de Controllers](docs/40--tech-manual/20--project-architecture-patterns/backend-patterns/controllers.md)
* [Camada de Serviços](docs/40--tech-manual/20--project-architecture-patterns/backend-patterns/services.md)
* [Multi-Tenancy](docs/40--tech-manual/20--project-architecture-patterns/backend-patterns/multi-tenancy.md)

---

## 📜 Histórico de Alterações

| Data | Versão | Autor | Descrição |
| :--- | :---: | :--- | :--- |
| 2026-01-05 | 1.0.0 | AI-INUYASHA | Primeira formalização do registro estruturado da tecnologia. |

## 🔗 Veja Também

> 🔗 **Links Relacionados**:
> * **[Tech Stack](../55--tech-stack/README.md)** — visão geral.
> * **[Manual Técnico](../40--tech-manual/README.md)** — padrões e arquiteturas relacionadas.
