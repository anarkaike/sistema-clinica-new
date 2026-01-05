# 📚 Stack Tecnológica

> Documento sincronizado automaticamente a partir de `.ai-doc/data/memory/tech-stack.md`.
> Última geração: 2026-01-05T07:52:53.972Z

_Não edite manualmente: utilize o SSoT ou ajuste o builder em `.ai-doc/kernel/scripts/docs/build-tech-stack.js`._

<!-- ------------------------------------ [AI-DOC-SMART] AUTO-GENERATED SECTION START ------------------------------------ -->
## 🛠️ Stack Principal

- **Framework Backend**: Laravel 12 (PHP 8.2)
- **APIs/Libraries**: Sanctum 4.2, Inertia.js Laravel ^2, Laravel MCP ^0.3.4
- **Framework Frontend**: Vue 3 (Composition API, `<script setup>`)
- **Estado**: Pinia (preferencial) e composables locais
- **Adaptador**: Inertia.js v2 (Stack Laravel + Vue)
- **Estilização**: Tailwind CSS v4 + padrões próprios
- **Banco de Dados**: PostgreSQL (produção), SQLite para testes
- **Infra**: Docker (dev), queue workers PHP, pipelines GitHub Actions (ver `.github/workflows`)

## 📐 Padrões de Arquitetura (Backend)

- **Service Layer**: Toda regra de negócio complexa deve estar em uma classe `Service` em `app/Services/`.
- **Repository Pattern**: Acesso a dados via `app/Repositories/` (Opcional para queries simples, obrigatório para complexas).
- **FormRequests**: Validação deve ser feita via FormRequest, nunca no Controller.
- **DTOs**: Use Data Transfer Objects para passar dados entre camadas.

## 🎨 Padrões de Arquitetura (Frontend)

- **Componentes**: Use componentes atômicos em `resources/js/Components/` e layouts em `resources/js/Layouts/`.
- **Estado**: Pinia para estado global; preferir composables/estado local para fluxos específicos.
- **Roteamento**: Inertia (controlado via Laravel) + arquivos em `resources/js/Pages`.
- **Ícones/UI**: Phosphor Icons, Heroicons e Headless UI; seguir tokens definidos em `resources/theme.json`.

## ⚠️ Regras Críticas

- **Não use jQuery**.
- **Não use Facades dentro de Models**.
- **Não comite secrets (.env)**.
<!-- ------------------------------------ [AI-DOC-SMART] AUTO-GENERATED SECTION END ------------------------------------ -->
