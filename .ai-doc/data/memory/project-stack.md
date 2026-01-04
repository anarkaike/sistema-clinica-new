# 🧠 Memória Técnica do Projeto

Este arquivo contém a definição técnica do projeto. Ele serve como a **Fonte da Verdade** para que a IA não precise alucinar bibliotecas ou versões.

## 🛠️ Stack Principal
- **Framework Backend**: Laravel 12 (PHP 8.2+)
- **Framework Frontend**: Vue 3 (Composition API, `<script setup>`)
- **Adaptador**: Inertia.js v2
- **Estilização**: Tailwind CSS v4
- **Banco de Dados**: PostgreSQL

## 📐 Padrões de Arquitetura (Backend)
- **Service Layer**: Toda regra de negócio complexa deve estar em uma classe `Service` em `app/Services/`.
- **Repository Pattern**: Acesso a dados via `app/Repositories/` (Opcional para queries simples, obrigatório para complexas).
- **FormRequests**: Validação deve ser feita via FormRequest, nunca no Controller.
- **DTOs**: Use Data Transfer Objects para passar dados entre camadas.

## 🎨 Padrões de Arquitetura (Frontend)
- **Componentes**: Use componentes atômicos em `resources/js/Components/`.
- **Estado**: Use Pinia para estado global complexo, mas prefira estado local do componente quando possível.
- **Ícones**: Use Phosphor Icons ou Heroicons (verificar `package.json`).

## ⚠️ Regras Críticas
- **Não use jQuery**.
- **Não use Facades dentro de Models**.
- **Não comite secrets (.env)**.
