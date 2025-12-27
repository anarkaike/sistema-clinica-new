---
title: PHP
subtitle: Versão 8.2
description: Linguagem de script de propósito geral popular que é especialmente adequada para desenvolvimento web.
author: Time Alpha Clinic
status: active
---

> 🍞 **Caminho**: [Home](../../README.md) > [Stack Tecnológica](./README.md) > [PHP]

# 🛠️ PHP

**Linguagem base do backend, utilizada com rigor e modernidade.**

> 🏷️ **Categoria**: Backend | 🚀 **Versão**: 8.2
>
> ![Status](https://img.shields.io/badge/Status-Em_Uso-success?style=flat-square)
> ![Licença](https://img.shields.io/badge/License-PHP-blue?style=flat-square)

---

## 🌍 Contexto de Mercado & Alternativas

O PHP moderno (8.0+) renasceu. Longe da linguagem caótica do passado, hoje oferece tipagem forte, JIT compiler, Enums e Attributes, competindo de igual para igual em performance web com outras linguagens interpretadas.

### Alternativas Consideradas
*   **Python**: Ótimo para IA, mas o PHP vence em performance bruta para requisições web síncronas e facilidade de deploy.
*   **Go (Golang)**: Melhor performance, mas menor produtividade para regras de negócio complexas e CRUDs se comparado ao Laravel/PHP.

### 🏆 Por que escolhemos PHP?
1.  **Maturidade**: Estabilidade comprovada em décadas de web.
2.  **Modernidade**: A versão 8.2 traz `readonly classes`, `enums` e `types` que tornam o código seguro e limpo.
3.  **Disponibilidade**: Fácil encontrar desenvolvedores e servidores compatíveis.

---

## 🏗️ Implementação no Projeto

Esqueça o PHP espaguete. Aqui escrevemos PHP como se fosse Java ou C#, com tipagem estrita e padrões de design.

### 📂 Estrutura de Arquivos
Todo o diretório `app/` é estritamente PHP orientado a objetos.

### 🧩 Padrões Adotados
*   **Strict Typing**: Todo arquivo PHP DEVE começar com `declare(strict_types=1);`.
*   **Constructor Property Promotion**: Para reduzir boilerplate em DTOs e Value Objects.
*   **Attributes**: Uso extensivo de atributos PHP 8 para metadados (ex: em Rotas e DTOs do Laravel Orion).

### ⚠️ Desafios & Soluções
> [!NOTE]
> **Desafio**: Garantir a tipagem em um ecossistema dinâmico.
> **Solução**: Uso rigoroso de ferramentas de análise estática (Larastan/PHPStan) e tipagem de retorno em todos os métodos.

---

## 📚 Recursos & Referências

### 🔗 Links Oficiais
*   [Documentação Oficial](https://www.php.net/docs.php)
*   [PHP The Right Way](https://phptherightway.com/)

### 📘 Documentação Interna Relacionada
*   [Padrões de Nomenclatura](../../40--tech-manual/00--nomenclatura.md)
