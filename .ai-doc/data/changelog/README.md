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
| **[`changelog-guide.md`](changelog-guide.md)** | Guia oficial de atualização (fluxo SemVer, checklist e troubleshooting). |
| **[`../README.md`](../README.md)** | Visão geral do kernel .ai-doc e convenções globais. |
| **[`../../ai-modules/___core/tools/tool--space-quality.md`](../../ai-modules/___core/tools/tool--space-quality.md)** | Hub de Qualidade para lint, dashboards e checklists oficiais. |
| **[`../../ai-modules/___analysis/tools/tool--qa-health-check.md`](../../ai-modules/___analysis/tools/tool--qa-health-check.md)** | Playbook completo do health check citado nas instruções. |

---

## 📝 Como Registrar Mudanças

Ao concluir uma tarefa em `.ai-doc/data/tasks`, adicione uma entrada no changelog seguindo o formato:

### Tipos de Mudança
*   `feature` / `Added`: novas funcionalidades.
*   `change` / `Changed`: alteração em feature existente.
*   `deprecated`: funcionalidade que será removida.
*   `removed`: funcionalidades removidas.
*   `bugfix` / `Fixed`: correções de bugs.
*   `security`: correções de vulnerabilidades.

> 🔗 **Guia Detalhado**: Consulte o [Guia de Atualização do Changelog](changelog-guide.md) para exemplos de código e boas práticas.

---

## 🤝 Convenções desta Pasta
*   **Validação**: Mantenha o `changelog.json` válido (use `npm run lint:json` ou validadores online).
*   **Referências reais**: Sempre cite arquivos/tarefas que existem no repositório.
*   **Histórico**: Não apague entradas antigas; apenas adicione novas versões no topo.
*   **QA obrigatório**: Execute o [Health Check](../../ai-modules/___analysis/tools/tool--qa-health-check.md) antes de atualizar `current_version`.

---

## 🔗 Links Relacionados
*   [Gestão de Tarefas](../10--tasks/README.md)
*   [Manual Técnico](../40--tech-manual/README.md)
