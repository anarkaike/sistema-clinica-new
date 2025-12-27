---
title: TypeScript
subtitle: Versão 5.6
description: Superset tipado de JavaScript que compila para JavaScript limpo.
author: Time Alpha Clinic
status: active
---

> 🍞 **Caminho**: [Home](../../README.md) > [Stack Tecnológica](./README.md) > [TypeScript]

# 🛠️ TypeScript

**JavaScript com superpoderes. Traz segurança de tipos e autocompletar inteligente para o frontend.**

> 🏷️ **Categoria**: Frontend | 🚀 **Versão**: 5.6
>
> ![Status](https://img.shields.io/badge/Status-Em_Uso-success?style=flat-square)
> ![Licença](https://img.shields.io/badge/License-Apache-blue?style=flat-square)

---

## 🌍 Contexto de Mercado & Alternativas

Em 2024+, escrever JavaScript puro (Vanilla) em projetos grandes é considerado irresponsável. TypeScript venceu a guerra dos tipos.

### Alternativas Consideradas
*   **JavaScript (ES6+)**: Flexível, mas propenso a erros de runtime (`undefined is not a function`) que só aparecem na mão do usuário.
*   **JSDoc**: Ajuda, mas é verboso e não oferece a mesma garantia de compilação que o TS.

### 🏆 Por que escolhemos TypeScript?
1.  **Manutenibilidade**: "Se compila, provavelmente funciona". Refatorar código em TS é seguro.
2.  **DX (Developer Experience)**: O VS Code entende o código, oferecendo sugestões de props de componentes e métodos de objetos.
3.  **Contrato Backend-Frontend**: Podemos tipar as respostas da API (usando Interfaces) para garantir que o front espere exatamente o que o back envia.

---

## 🏗️ Implementação no Projeto

Nosso modo TypeScript é **Strict**. Não permitimos `any` explícito se puder ser evitado.

### 📂 Estrutura de Arquivos

```text
resources/js/
├── types/          # Definições globais (.d.ts) e Interfaces compartilhadas
└── app.ts          # Ponto de entrada tipado
```

### 🧩 Padrões Adotados
*   **Interfaces de Modelo**: Para cada Model do Laravel, temos uma Interface TS equivalente em `resources/js/types/models.d.ts` (ou similar).
*   **Props Tipadas**: Componentes Vue usam `defineProps<PropsInterface>()`.
*   **Generics**: Usados em componentes de Tabela e Select para garantir que o tipo de dado selecionado seja preservado.

### ⚠️ Desafios & Soluções
> [!NOTE]
> **Desafio**: Sincronizar tipos do Backend (PHP) com Frontend (TS).
> **Solução**: Atualmente manual ou via geração de tipos (ex: `spatie/laravel-typescript-transformer` pode ser considerado no futuro). Hoje, mantemos interfaces espelhadas manualmente.

---

## 📚 Recursos & Referências

### 🔗 Links Oficiais
*   [Documentação Oficial](https://www.typescriptlang.org/docs/)
*   [Total TypeScript](https://www.totaltypescript.com/)

### 📘 Documentação Interna Relacionada
*   [Padrões de Tipagem](../../40--tech-manual/20--project-architecture-patterns/frontend-patterns/frontend-libraries.md)
