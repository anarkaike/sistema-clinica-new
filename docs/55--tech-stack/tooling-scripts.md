---
title: Scripts & Tooling
subtitle: Ferramentas de desenvolvimento e automação
description: Documentação dos scripts utilitários do projeto (setup, deploy, i18n).
author: Sistema Clínica Team
status: active
---

> 🍞 **Caminho**: [Home](../../README.md) > [Stack Tecnológica](./README.md) > Scripts & Tooling

# 🛠️ Scripts & Tooling

**Coleção de scripts e utilitários para acelerar o desenvolvimento e garantir consistência.**

> 🏷️ **Categoria**: DevOps/DX | 🚀 **Localização**: `/scripts`
>
> ![Status](https://img.shields.io/badge/Status-Active-success?style=flat-square)

---

## 🏗️ Scripts de Ambiente

Scripts para configuração e manutenção do ambiente de desenvolvimento.

### `fresh-env.sh`
Reseta o ambiente de banco de dados completamente.

*   **Uso**: `npm run db:fresh-env` (via package.json)
*   **O que faz**:
    1.  Derruba o banco de dados.
    2.  Roda as migrations do zero.
    3.  Roda os seeders essenciais.
    4.  Limpa caches.
*   **Quando usar**: Quando você puxar uma atualização grande do git e o banco quebrar, ou quando quiser "começar do zero".

---

## 🚀 Scripts de Deploy

### `00-laravel-deploy.sh`
Script utilizado pelo Render.com (ou CI/CD) para deploy da aplicação.

*   **O que faz**:
    1.  Instala dependências PHP e Node.
    2.  Compila assets (Vite).
    3.  Roda migrations (`--force`).
    4.  Otimiza caches (config, route, view).

---

## 🌍 Scripts de Internacionalização (i18n)

Scripts para gerenciar traduções automatizadas e consistência.

> [!TIP]
> Veja a documentação completa em **[Guia de Internacionalização (i18n)](../../40--tech-manual/i18n.md#🛠️-ferramentas--scripts-de-desenvolvimento)**.

| Script | Função |
| :--- | :--- |
| `extract-i18n.js` | Extrai chaves `$t()` do código fonte. |
| `sync-i18n.js` | Sincroniza chaves entre idiomas. |
| `fix-untranslated.js` | Marca chaves faltantes. |
| `cleanup-unused.js` | Remove chaves obsoletas. |

---

## 📦 Scripts do package.json

Mapeamento dos comandos NPM mais usados:

```json
"scripts": {
    "dev": "Inicia servidor Vite + Laravel (Hot Reload)",
    "build": "Compila assets para produção",
    "test": "Roda testes unitários (Vitest)",
    "test:e2e": "Roda testes E2E (Playwright)",
    "db:fresh": "Reseta banco de dados (PHP only)",
    "db:fresh-env": "Reseta ambiente completo (Shell script)"
}
```
