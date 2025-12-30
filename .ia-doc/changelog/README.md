> 🍞 **Caminho**: [Home](../README.md) > Changelog & Versionamento

# 📜 Changelog & Versionamento

**Registro histórico de mudanças e versionamento do sistema.**

> 📅 **Última Atualização**: 2025-02-23 | 👤 **Responsável**: Gerência de Configuração
>
> ![Status](https://img.shields.io/badge/Status-Ativo-success?style=flat-square)
> ![Tipo](https://img.shields.io/badge/Tipo-Processo-blue?style=flat-square)

## 📑 Conteúdo

### 📂 Visão Geral
Esta pasta mantém o registro histórico de todas as mudanças significativas no projeto. Seguimos o padrão [Keep a Changelog](https://keepachangelog.com/en/1.0.0/) e Versionamento Semântico.

### 🗂️ Arquivos e Recursos

| Arquivo | Descrição |
| :--- | :--- |
| **[`changelog.json`](changelog.json)** | Registro estruturado das mudanças, útil para automações ou exibição no frontend. |
| **[`changelog-guide.md`](changelog-guide.md)** | Guia completo sobre como escrever boas entradas de changelog e manter o arquivo JSON. |

---

## 📝 Como Registrar Mudanças

Ao concluir uma tarefa em `docs/10--tasks`, adicione uma entrada no changelog seguindo o formato:

### Tipos de Mudança
*   `Added`: para novas funcionalidades.
*   `Changed`: para alterações em funcionalidades existentes.
*   `Deprecated`: para funcionalidades que serão removidas em breve.
*   `Removed`: para funcionalidades removidas.
*   `Fixed`: para correção de bugs.
*   `Security`: para correções de vulnerabilidades.

> 🔗 **Guia Detalhado**: Consulte o [Guia de Atualização do Changelog](changelog-guide.md) para exemplos de código e boas práticas.

---

## 🤝 Convenções desta Pasta
*   **Validação**: Mantenha o `changelog.json` sempre válido (JSON lint).
*   **Histórico**: Não apague histórico; apenas adicione novas versões no topo.

---

## 🔗 Links Relacionados
*   [Gestão de Tarefas](../10--tasks/README.md)
*   [Manual Técnico](../40--tech-manual/README.md)
