---
type: task-feature
title: Task 00042 - Cobertura i18n strings fixas
subtitle: Normalização multilíngue concluída
description: Todas as chaves de interface do fluxo de pacotes/procedimentos agora usam `t('...')` e possuem traduções em pt-BR, en-US, es-ES, fr-FR, it-IT, ja-JP, de-DE e zh-CN.
author: AI-GAARA
status: done
---

> 🍞 **Caminho**: [Home](../../README.md) > [Tarefas](../README.md) > Concluídas

## 🎯 Objetivo
Garantir a cobertura completa de internacionalização (i18n) para strings fixas no fluxo de pacotes e procedimentos.

## 📚 Contexto
- Necessidade de suportar múltiplos idiomas (pt-BR, en-US, etc.) na interface de pacotes.
- Padronização do uso de chaves `t('...')` em todo o frontend.

# ✅ Task: 00042 - Cobertura i18n strings fixas

**Resumo:** o fluxo de **Pacotes de Serviços** agora consome exclusivamente chaves via `t('servicePackages.*')`, e todas essas chaves estão presentes em cada arquivo de idioma suportado.

## 🔑 Chaves utilizadas (fabric & atributos)

1. `servicePackages.title`, `subtitle`, `titlePage`, `subtitlePage` → cabeçalho da `ServicePackagesPage`.  
2. `servicePackages.searchPlaceholder`, `newPackage`, `formModalTitle`, `formModalSubtitle`, `formModalEditTitle`, `formModalEditSubtitle`, `createButtonLabel` → títulos e CTAs na página de listagem.  
3. `servicePackages.stats.*` (`totalPackages`, `topPackages`, `topScheduled`, `topForgotten`, `deltaSuffix`) → os quatro cards de estatísticas.  
4. `servicePackages.emptyState.*` (`title`, `description`, `actionButton`) → `ListServicePackages` e empty states.  
5. `servicePackages.fields.*` (`name`, `description`, `totalPrice`, `discount`, `status`, `service`) → labels dos formulários de criação/edição.  
6. `servicePackages.items.*` (`title`, `empty`, `addPrompt`, `addButton`, `itemTotal`, `item`, `items`, `unknownService`, `fields`...) → componentes de itens do pacote.  
7. `servicePackages.tooltips.*` → informações contextuais nas estatísticas/itens.

## 🌐 Traduções confirmadas

Todas as chaves acima aparecem nos arquivos de idioma listados abaixo (exemplos com citações):

- **pt-BR**: `resources/js/i18n/messages/pt-BR.ts#719-780` mostra `servicePackages.stats`, filtros, emptyState etc.  
- **en-US**: mesmas chaves em `resources/js/i18n/messages/en-US.ts#526-590`.  
- **es-ES**: confirma `stats`, `emptyState`, `fields` em `resources/js/i18n/messages/es-ES.ts#382-406`.  
- **fr-FR**: blocos completos em `resources/js/i18n/messages/fr-FR.ts#382-403`.  
- **it-IT**: `stats` + demais chaves em `resources/js/i18n/messages/it-IT.ts#381-402`.  
- **ja-JP**: `servicePackages.stats` e `fields` em `resources/js/i18n/messages/ja-JP.ts#374-395`.  
- **de-DE**: mesmas traduções em `resources/js/i18n/messages/de-DE.ts#390-411`.  
- **zh-CN**: chaves confirmadas em `resources/js/i18n/messages/zh-CN.ts#317-338`.

## ✅ Status

- [x] Componentes front (página, listas, cards e formulários) usam `t('servicePackages.*')`.  
- [x] Todos os idiomas contêm os namespaces necessários.  
- [x] Tests, links e documentação revisados para o novo padrão.  
- [x] Task movida para finalizadas após inventário completo.



## 🛠 Plano de Implementação

- [x] Tarefa concluída (Plano migrado ou não registrado originalmente).


## 📜 Histórico de Alterações

| Data | Versão | Autor | Descrição |
| :--- | :---: | :--- | :--- |
| 2025-12-29 | 1.0.0 | AI Agent | Adição automática de Histórico de Alterações. |

