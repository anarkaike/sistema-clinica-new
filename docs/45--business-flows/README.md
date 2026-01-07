> 🍞 **Caminho**: [Home](../README.md) > Fluxos de Negócio (Business Flows)

# 45--business-flows · Hub de Fluxos Multi-Entidade

> ![Status](https://img.shields.io/badge/Status-Em%20constru%C3%A7%C3%A3o-yellow?style=flat-square)
> ![SSoT](https://img.shields.io/badge/SSoT-Refer%C3%AAncias%20relativas-blue?style=flat-square)

Este diretório consolida narrativas ponta a ponta que envolvem **múltiplas entidades, serviços e automações**. O objetivo é reduzir a carga cognitiva quando precisamos entender regras complexas (Agenda ↔ Financeiro, Atendimento ↔ Notificações, etc.) conectando:

- **Processo de negócio** (usuário / operação)
- **Entidades e regras** (tech manual, módulos Laravel)
- **Implementação real** (controllers, services, jobs, events)
- **Telemetria e automações** (sensores, dashboards, scripts IA)

---

## 📚 Conteúdo

| Fluxo | Status | Descrição | Links Relacionados |
| :--- | :--- | :--- | :--- |
| `agenda-fullfill` *(draft)* | 🟡 | Fluxo completo de agendamento e confirmação de atendimento. | [Manual do Usuário – Agendar Paciente](../30--user-manual/33--flows/README.md#-recepção) |
| `billing-adjustments` *(draft)* | 🟡 | Geração de faturas, ajustes e sincronização com convênios. | [Manual do Usuário – Faturar Convênio](../30--user-manual/33--flows/README.md#-financeiro) |
| `care-journey` *(backlog)* | ⚪ | Jornada Assistencial (Atendimento + Evoluções + Notificações). | [Manual do Usuário – Realizar Atendimento](../30--user-manual/33--flows/README.md#-clínico) |

> ✅ **Regra de ouro**: Todo fluxo aqui **deve linkar** para o SSoT existente (tech manual, entidades, tasks, scripts). Não copie trechos inteiros; referencie.

---

## 🧱 Template Oficial de Fluxo

Crie uma subpasta (`45--business-flows/<slug>/README.md`) usando a estrutura abaixo (ajuste emojis conforme necessário):

```markdown
> 🍞 **Caminho**: [...breadcrumb...]

# Fluxo: <Nome>
![Status](https://img.shields.io/badge/Status-🟢_Ativo-success?style=flat-square)

## 🎯 Contexto & Objetivo
- Cenário de negócio
- Personas / times envolvidos

## 🧩 Entidades & Artefatos
- Modelos principais (link para `40--tech-manual/40--entities/...`)
- Serviços / Jobs / Events relevantes

## 🔄 Sequência (Passo a Passo)
1. ...
2. ...
> Inclua diagramas em `diagrams/` quando fizer sentido.

## ⚖️ Regras de Negócio & Validações
- Regra, condição, fallback
- Link para `tmp--global--doc-business-rule.md` quando existir

## 🛠 Implementação Real
- Controllers / Services / Actions (links para arquivos no repo)
- BP de APIs (Rotas, scopes, policies)

## 📊 Telemetria & Alertas
- Sensores, dashboards, insights
- Scripts `ai:sensors`, `ai:auto-ritual`, bundlers

## ✅ Checklists Operacionais
- Antes de executar
- Durante
- Após (handover, ClickUp, Coffee-break)

## 🔗 Referências Cruzadas
- Manual do Usuário
- Tech Manual
- Tasks (use `npm run ai:tasks:view -- --status in-dev` para copiar o link oficial do SSoT `.ai-doc/data/tasks/`)
- Coffee-posts / Changelog
```

---

## 📐 Convenções Globais

| Regra | Descrição |
| :--- | :--- |
| **SSoT** | Sempre usar links relativos para docs existentes. Se precisar repetir conteúdo, cite com `> Referência`. |
| **Estrutura** | Uma pasta por fluxo (`45--business-flows/<slug>/`). Coloque anexos em `attachments/` e diagramas em `diagrams/`. |
| **Terminologia** | Reutilize nomes oficiais de entidades (ver `40--tech-manual/40--entities/`). |
| **Telemetria** | Referencie `.ai-doc/data/reports/*`, `.ai-doc/data/analysis/insights/*` ou dashboards em `docs/99--metrics/`. |
| **Kernel** | Alterações nesta pasta exigem rodar `npm run ai:lint` e, se afetarem regras, executar `tool--sys-autoconfig.md`. |

---

## 🔄 Próximos Passos
1. **Fluxos prioritários**: `agenda-fullfill`, `billing-adjustments`.
2. **Ferramentas auxiliares**: usar Laravel Boost MCP para extrair dependências (rotas, models, logs) e anexar nas seções “Implementação”.
3. **Processo**: cada fluxo criado deve virar referência no `docs/README.md` (ver seção “Detalhamento por Diretório”).

---

> ℹ️ Dúvidas? Consulte `docs/40--tech-manual/README.md` ou o módulo ___core em `.ai-doc/ai-modules/___core/instruction.md`.
