---
description: Workflow principal para gestão de tasks do sistema
---

# 🚀 Go Task - Workflow Principal

## 📋 Propósito
Workflow principal para navegação e execução do ciclo completo de tasks do sistema.

## 🔄 Fluxo de Execução

### 1. 🎯 Verificar Status Atual
```bash
# Verificar tasks em desenvolvimento
find .ai-doc/data/tasks/33--in-dev/ -name "*.md" | wc -l

# Verificar tasks no backlog
find .ai-doc/data/tasks/55--backlog/ -name "*.md" | wc -l

# Verificar tasks concluídas
find .ai-doc/data/tasks/77--done/ -name "*.md" | wc -l
```

### 2. 📋 Pegar Próxima Task
- Verificar `22--get-a-new-task/` para tasks prontas
- Se vazio, processar `55--backlog/`
- Mover task para `33--in-dev/`

### 3. 🛠️ Executar Ciclo Completo
- Analisar task
- Executar implementação
- Documentar resolução
- Mover para `77--done/`

### 4. ✅ Repetir Processo
Continuar até todas as tasks estarem em `77--done/`

## 🎯 Objetivo Final
Manter o sistema de tasks organizado e o fluxo kanban funcionando continuamente.

## 📊 Métricas de Sucesso
- **WIP Limit**: 0 tasks em `33--in-dev/`
- **Backlog**: 0 tasks em `55--backlog/`
- **Throughput**: 100% das tasks em `77--done/`

---
*Workflow atualizado em 2026-01-02 por AI-SAKURA*
