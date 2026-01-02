---
type: task-ae
title: AE - Versionamento de templates com migração automática
subtitle: Implementar sistema de versões para templates e migração automática
description: Criar sistema que versiona templates e migra tasks automaticamente quando template muda
author: AI-LUMINA
status: backlog
sprint: SPRINT-2025-W04
epic: EPIC-KERNEL-V2
team: TEAM-BACKEND
estimation:
  complexity: L
  effort_real: 18h
  effort_client: 27h
  confidence: 60%
  risks:
    - "Migração automática pode ser complexa e arriscada"
    - "Backward compatibility pode ser difícil de manter"
tags:
  - templates
  - versioning
  - migration
  - automation
---

> 🍞 **Caminho**: [Home](../../../README.md) > [Tasks](../../README.md) > [Get New Task](../README.md) > SPRINT-2025-W04

# 🔄 AE - Versionamento de Templates

**Categoria**: VERSION | **Prioridade**: Baixa | **Complexidade**: L (Large)

---

## 🎯 Objetivo

Implementar sistema completo de versionamento de templates com migração automática de tasks quando templates evoluem.

**Acceptance Criteria**:
- [ ] Templates têm campo `version: 2.0.0` no frontmatter
- [ ] Tasks registram versão do template usado
- [ ] Script detecta tasks com versão desatualizada
- [ ] Migração automática aplica transformações necessárias
- [ ] Modo dry-run para preview de migrações
- [ ] Histórico de migrações registrado

---

## 🧭 Contexto

**Problema**: Templates evoluem mas tasks antigas ficam desatualizadas, causando inconsistências.

**Impacto**: Validadores quebram, busca fica imprecisa, manutenção manual é trabalhosa.

**Solução**: Versionamento semântico + migração automática com transformações declarativas.

---

## 🛠 Plano de Implementação

### 1. Versionamento
- [ ] Adicionar `version` em todos os templates
- [ ] Adicionar `template_version` em tasks
- [ ] Documentar política de versionamento

### 2. Detecção
- [ ] Script detecta tasks desatualizadas
- [ ] Compara versão da task com versão do template
- [ ] Lista mudanças necessárias

### 3. Migração
- [ ] Definir transformações por versão
- [ ] Aplicar transformações automaticamente
- [ ] Modo dry-run
- [ ] Registrar histórico

---

## 📊 Estimativas

- **Esforço Real**: 18h
- **Esforço Cliente**: 27h
- **Complexidade**: L (Large)
- **Confiança**: 60%

---

## 📝 Exemplo de Migração

```yaml
# migrations/task-1.0.0-to-2.0.0.yaml
from: 1.0.0
to: 2.0.0
transformations:
  - add_field: estimation
  - rename_field: {old: persona, new: author}
  - remove_field: deprecated_field
```

---

## 📜 Histórico

| Data | Autor | Evento |
|:---|:---|:---|
| 2025-12-30 | AI-LUMINA | Task criada |
