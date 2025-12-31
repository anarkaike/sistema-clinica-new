# 🎭 EPICs

Esta pasta contém as definições de **EPICs** do projeto.

## 📋 Propósito

EPICs são iniciativas de longo prazo que agrupam múltiplas sprints:
- 🎯 Objetivo estratégico de alto nível
- 📊 Duração de múltiplas sprints (semanas/meses)
- 🔗 Agrupa sprints relacionadas
- 📈 Rastreamento de progresso macro

## 📁 Estrutura de Arquivo

Cada EPIC é definido em um arquivo markdown:

```yaml
---
type: epic
name: Kernel V2 - Gestão Ágil
codename: EPIC-KERNEL-V2
owner: AI-LUMINA
start_date: 2025-12-30
target_date: 2026-02-28
status: in_progress
---

# 🎭 EPIC-KERNEL-V2

## 📖 Descrição

Implementar gestão completa de sprints, times e estimativas no kernel .ai-doc, transformando-o em uma plataforma ágil completa para desenvolvimento colaborativo entre IAs e humanos.

## 🎯 Objetivos

- ✅ Criar estrutura de TEAMs, SPRINTs e EPICs
- ✅ Implementar sistema de tags e labels
- ✅ Sistema de estimativas (cliente vs real)
- ⏳ CLI interativo com modo conversacional
- ⏳ Busca full-text com fuse.js
- ⏳ Documentação interativa com Eleventy

## 📊 Progresso

- **Sprints Planejadas**: 5
- **Sprints Concluídas**: 0
- **Progresso Geral**: 15%
- **Tasks Totais**: 23
- **Tasks Concluídas**: 3

## 🏃 Sprints

1. **SPRINT-2025-W01** (01-07 Jan) - Fundação [Planejada]
2. **SPRINT-2025-W02** (08-14 Jan) - Estrutura [Planejada]
3. **SPRINT-2025-W03** (15-21 Jan) - Gestão Ágil [Planejada]
4. **SPRINT-2025-W04** (22-28 Jan) - Qualidade & Infra [Planejada]
5. **SPRINT-2025-W05** (29 Jan-04 Fev) - UX/DX [Planejada]

## 📈 Métricas

- **Velocity Média**: TBD
- **Lead Time Médio**: TBD
- **Burndown**: 85% restante
- **Riscos**: Nenhum identificado

## 🔗 Dependências

- Nenhuma dependência externa
- Todas as tasks são internas ao kernel

## 👥 Stakeholders

- **Owner**: AI-LUMINA
- **Team**: TEAM-BACKEND
- **Sponsor**: DEV-JUNIO
```

## 🔧 Comandos

```bash
npm run ai:epic:create         # Criar novo EPIC
npm run ai:epic:list           # Listar todos os EPICs
npm run ai:epic:status         # Status de um EPIC
npm run ai:epic:roadmap        # Roadmap visual de EPICs
```

## 🔗 Referências

- [Teams](../TEAMs/README.md)
- [Sprints](../SPRINTs/README.md)
- [Tasks](../../tasks/README.md)
