---
title: Day.js
subtitle: Versão 1.11
description: Alternativa minimalista de 2kB ao Moment.js.
author: Time Alpha Clinic
status: active
---

> 🍞 **Caminho**: [Home](../../README.md) > [Stack Tecnológica](./README.md) > [Day.js]

# 🛠️ Day.js

**Manipulação de datas e horas sem dor e sem peso.**

> 🏷️ **Categoria**: Frontend | 🚀 **Versão**: 1.11
>
> ![Status](https://img.shields.io/badge/Status-Em_Uso-success?style=flat-square)
> ![Licença](https://img.shields.io/badge/License-MIT-blue?style=flat-square)

---

## 🌍 Contexto de Mercado & Alternativas

Datas em JS (`Date` object) são notoriamente ruins de trabalhar.

### Alternativas Consideradas
*   **Moment.js**: O rei antigo, mas agora está em modo de manutenção e é GIGANTE (bundle size ruim). O próprio time do Moment recomenda não usar em projetos novos.
*   **date-fns**: Excelente (tree-shakable), mas a sintaxe funcional (`format(new Date(), ...)` é diferente da sintaxe orientada a objetos (`dayjs().format()`) que muitos devs preferem.
*   **Luxon**: Poderoso (fuso horários), mas mais pesado que Day.js.

### 🏆 Por que escolhemos Day.js?
1.  **API Compatível com Moment**: Para quem conhece Moment, a transição é instantânea.
2.  **Tamanho**: Apenas 2kB. Performance é feature.
3.  **Imutabilidade**: Ao contrário do Moment, operações no Day.js não mudam o objeto original, prevenindo bugs sutis.

---

## 🏗️ Implementação no Projeto

Usado globalmente para formatar datas na UI e manipular lógicas de tempo.

### 📂 Estrutura de Arquivos

```text
resources/js/utils/date.ts # Configuração global (Plugins, Locale pt-br)
```

### 🧩 Padrões Adotados
*   **Plugins**: Ativamos plugins essenciais como `customParseFormat`, `relativeTime` (para "há 2 horas") e `timezone`.
*   **Filtros Vue**: Disponibilizamos helpers globais `$date()` nos templates para formatação rápida.

### ⚠️ Desafios & Soluções
> [!NOTE]
> **Desafio**: Formatos de data diferentes por idioma.
> **Solução**: Configuramos o locale dinamicamente baseado na preferência do usuário logado.

---

## 📚 Recursos & Referências

### 🔗 Links Oficiais
*   [Documentação Oficial](https://day.js.org/)

### 📘 Documentação Interna Relacionada
*   [Bibliotecas Frontend](../../40--tech-manual/20--project-architecture-patterns/frontend-patterns/frontend-libraries.md)
