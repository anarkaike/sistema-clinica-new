---
title: Componentes de Domínio e Ferramentas
subtitle: Docs, Patients, ThemeBuilder e Changelog
description: Componentes reutilizáveis mas acoplados a domínios específicos ou ferramentas de desenvolvimento.
author: Sistema Clínica Team
status: active
---

> 🍞 **Caminho**: [Home](../../../../../README.md) > [Tech Manual](../../../README.md) > [Frontend](../../README.md) > [Global Components](./README.md) > Domain Components

# 🏢 Componentes de Domínio e Ferramentas

**Diferente dos componentes puramente visuais (UI), estes componentes carregam lógica de negócio específica ou servem como ferramentas internas.**

> 📅 **Última Atualização**: 2025-12-27 | 👤 **Autor**: Sistema Clínica Team
>
> ![Status](https://img.shields.io/badge/Status-Ativo-success?style=flat-square)

---

## 1. 📂 Docs (Gestão de Documentos)

Componentes localizados em `resources/js/Components/Docs` para gerenciar permissões e compartilhamento de documentos.

### DocAccessManager
Gerencia a visibilidade de um documento (Privado, Público, Link) e lista usuários com acesso.

```vue
<DocAccessManager 
  :form="documentForm" 
  :linkedUsers="usersWithAccess"
  :canEdit="userCanEdit"
/>
```

### ParticipantSelector
Interface para convidar novos usuários (participantes) para colaborar em um documento.

```vue
<ParticipantSelector
  :participants="currentParticipants"
  @add="inviteUser"
  @remove="removeUser"
/>
```

---

## 2. 🏥 Patients (Pacientes)

Componentes localizados em `resources/js/Components/patients` para visualização padronizada de dados de pacientes.

### PatientDetails
Exibe uma visão completa do paciente em abas (Dados, Procedimentos, Comandas, etc.).

```vue
<PatientDetails :item="patientData" />
```

### PatientRow
(Uso interno) Renderiza uma linha de paciente em listas customizadas.

---

## 3. 📢 ChangelogModal

Modal especializado para exibir o histórico de alterações do sistema.

*   **Localização**: `resources/js/Components/ChangelogModal.vue`
*   **Funcionalidades**:
    *   Lista versões não lidas.
    *   Permite marcar versão como "Lida" ou "Testada".
    *   Integração com `useChangelog` composable.

---

## 4. 🎨 ThemeBuilder

Ferramenta de desenvolvimento para criação e teste de temas (Light/Dark modes, paletas de cores).

*   **Localização**: `resources/js/Components/ThemeBuilder`
*   **Uso**: Apenas em ambiente de desenvolvimento ou rota de admin (`/theme-builder`).
*   **Persistência**: Salva configurações no `localStorage`.

### Estrutura
*   `ThemeBuilderMainForm`: Editor de variáveis CSS.
*   `ThemeBuilderTests`: Galeria de componentes para testar o tema aplicado.
*   `ThemeBuilderJson`: Exportação do tema em JSON.

---

## 5. ⚠️ Notas de Arquitetura

Embora estes componentes estejam na pasta `Components` (global), eles **não são genéricos**.
*   Eles dependem de estruturas de dados específicas (ex: objeto `patient`, store de `changelog`).
*   Não devem ser usados fora de seus contextos de negócio.
*   Para novos componentes de negócio, prefira criar dentro dos módulos (`resources/js/modules/{domain}/components`) a menos que sejam usados em **vários** domínios diferentes.
